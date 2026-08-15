import express, { Request, Response, NextFunction } from 'express';
import path from 'path';
import fs from 'fs';
import dotenv from 'dotenv';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import multer from 'multer';
import { createServer as createViteServer } from 'vite';
import { getDb, saveDb } from './src/db/database.js';
import { analyzeImageWithGroq } from './src/services/groqService.js';

dotenv.config();

const PORT = 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'ai-ui-ux-critics-secret-key-2026';
const UPLOADS_DIR = path.resolve(process.cwd(), 'uploads');

if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

// Multer Storage setup
const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, UPLOADS_DIR);
  },
  filename: (_req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname) || '.png';
    cb(null, `screenshot-${uniqueSuffix}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
  fileFilter: (_req, file, cb) => {
    const allowedTypes = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp'];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid image format. Supported formats: PNG, JPG, JPEG, WEBP'));
    }
  },
});

// Middleware for JWT Authentication
export interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    email: string;
    name: string;
  };
}

function authenticateToken(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    res.status(401).json({ success: false, message: 'Unauthorized: Access token missing' });
    return;
  }

  jwt.verify(token, JWT_SECRET, (err: any, user: any) => {
    if (err) {
      res.status(403).json({ success: false, message: 'Forbidden: Invalid or expired token' });
      return;
    }
    req.user = user;
    next();
  });
}

async function startServer() {
  const app = express();

  app.use(express.json({ limit: '15mb' }));
  app.use(express.urlencoded({ extended: true, limit: '15mb' }));

  // Serve uploaded images statically
  app.use('/uploads', express.static(UPLOADS_DIR));

  // Ensure DB initialized
  const db = await getDb();

  // ==========================================
  // API ROUTES
  // ==========================================

  // 1. Health check
  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({
      success: true,
      message: 'AI UI/UX Critics Server is healthy',
      timestamp: new Date().toISOString(),
    });
  });

  // 2. Register
  app.post('/api/auth/register', async (req: Request, res: Response) => {
    try {
      const { name, email, password } = req.body;

      if (!name || !email || !password) {
        res.status(400).json({ success: false, message: 'Name, email, and password are required' });
        return;
      }

      if (password.length < 6) {
        res.status(400).json({ success: false, message: 'Password must be at least 6 characters long' });
        return;
      }

      const stmtCheck = db.prepare('SELECT * FROM users WHERE email = ?');
      stmtCheck.bind([email.toLowerCase().trim()]);
      const existing = stmtCheck.step() ? stmtCheck.getAsObject() : null;
      stmtCheck.free();

      if (existing) {
        res.status(400).json({ success: false, message: 'A user with this email already exists' });
        return;
      }

      const passwordHash = await bcrypt.hash(password, 10);
      const userId = 'usr_' + Date.now() + '_' + Math.random().toString(36).substring(2, 8);
      const createdAt = new Date().toISOString();

      db.run('INSERT INTO users (id, name, email, password_hash, created_at) VALUES (?, ?, ?, ?, ?)', [
        userId,
        name.trim(),
        email.toLowerCase().trim(),
        passwordHash,
        createdAt,
      ]);
      saveDb();

      const userObj = { id: userId, name: name.trim(), email: email.toLowerCase().trim() };
      const token = jwt.sign(userObj, JWT_SECRET, { expiresIn: '7d' });

      res.status(201).json({
        success: true,
        message: 'Registration successful',
        data: {
          token,
          user: { ...userObj, createdAt },
        },
      });
    } catch (err: any) {
      console.error('Registration error:', err);
      res.status(500).json({ success: false, message: err?.message || 'Server error during registration' });
    }
  });

  // 3. Login
  app.post('/api/auth/login', async (req: Request, res: Response) => {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        res.status(400).json({ success: false, message: 'Email and password are required' });
        return;
      }

      const stmt = db.prepare('SELECT * FROM users WHERE email = ?');
      stmt.bind([email.toLowerCase().trim()]);
      const user = stmt.step() ? stmt.getAsObject() : null;
      stmt.free();

      if (!user) {
        res.status(401).json({ success: false, message: 'Invalid email or password' });
        return;
      }

      const validPassword = await bcrypt.compare(password, String(user.password_hash));
      if (!validPassword) {
        res.status(401).json({ success: false, message: 'Invalid email or password' });
        return;
      }

      const userObj = {
        id: String(user.id),
        name: String(user.name),
        email: String(user.email),
      };

      const token = jwt.sign(userObj, JWT_SECRET, { expiresIn: '7d' });

      res.json({
        success: true,
        message: 'Login successful',
        data: {
          token,
          user: {
            ...userObj,
            createdAt: String(user.created_at),
          },
        },
      });
    } catch (err: any) {
      console.error('Login error:', err);
      res.status(500).json({ success: false, message: err?.message || 'Server error during login' });
    }
  });

  // 4. Get current user profile
  app.get('/api/auth/me', authenticateToken, (req: AuthenticatedRequest, res: Response) => {
    try {
      const userId = req.user?.id;
      const stmt = db.prepare('SELECT id, name, email, created_at FROM users WHERE id = ?');
      stmt.bind([userId]);
      const user = stmt.step() ? stmt.getAsObject() : null;
      stmt.free();

      if (!user) {
        res.status(404).json({ success: false, message: 'User not found' });
        return;
      }

      res.json({
        success: true,
        message: 'User retrieved successfully',
        data: {
          id: String(user.id),
          name: String(user.name),
          email: String(user.email),
          createdAt: String(user.created_at),
        },
      });
    } catch (err: any) {
      res.status(500).json({ success: false, message: err?.message || 'Server error' });
    }
  });

  // 5. Logout
  app.post('/api/auth/logout', (_req: Request, res: Response) => {
    res.json({ success: true, message: 'Logged out successfully' });
  });

  // 6. Analyze screenshot
  app.post('/api/analysis/analyze', authenticateToken, upload.single('image'), async (req: AuthenticatedRequest, res: Response) => {
    try {
      if (!req.file) {
        res.status(400).json({ success: false, message: 'No screenshot uploaded' });
        return;
      }

      const userId = req.user?.id;
      if (!userId) {
        res.status(401).json({ success: false, message: 'Unauthorized' });
        return;
      }

      const filePath = req.file.path;
      const mimeType = req.file.mimetype;
      const publicImagePath = `/uploads/${req.file.filename}`;

      console.log(`Received screenshot for user ${userId}: ${filePath}`);

      // Perform AI Analysis using Groq Vision API
      const analysisOutput = await analyzeImageWithGroq(filePath, mimeType);

      const analysisId = 'anl_' + Date.now() + '_' + Math.random().toString(36).substring(2, 8);
      const createdAt = new Date().toISOString();

      db.run(
        `INSERT INTO analyses (
          id, user_id, image_path, overall_score, visual_design_score,
          usability_score, accessibility_score, layout_score, typography_score,
          color_score, issues, suggestions, strengths, summary, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          analysisId,
          userId,
          publicImagePath,
          analysisOutput.overall_score,
          analysisOutput.visual_design_score,
          analysisOutput.usability_score,
          analysisOutput.accessibility_score,
          analysisOutput.layout_score,
          analysisOutput.typography_score,
          analysisOutput.color_score,
          JSON.stringify(analysisOutput.issues),
          JSON.stringify(analysisOutput.suggestions),
          JSON.stringify(analysisOutput.strengths),
          analysisOutput.summary,
          createdAt,
        ]
      );
      saveDb();

      const resultData = {
        id: analysisId,
        userId,
        imagePath: publicImagePath,
        overallScore: analysisOutput.overall_score,
        visualDesignScore: analysisOutput.visual_design_score,
        usabilityScore: analysisOutput.usability_score,
        accessibilityScore: analysisOutput.accessibility_score,
        layoutScore: analysisOutput.layout_score,
        typographyScore: analysisOutput.typography_score,
        colorScore: analysisOutput.color_score,
        issues: analysisOutput.issues,
        suggestions: analysisOutput.suggestions,
        strengths: analysisOutput.strengths,
        summary: analysisOutput.summary,
        createdAt,
      };

      res.status(201).json({
        success: true,
        message: 'Analysis completed successfully',
        data: resultData,
      });
    } catch (err: any) {
      console.error('Analysis endpoint error:', err);
      res.status(500).json({ success: false, message: err?.message || 'Error processing UI analysis' });
    }
  });

  // 7. Get Analysis History for User
  app.get('/api/analysis/history', authenticateToken, (req: AuthenticatedRequest, res: Response) => {
    try {
      const userId = req.user?.id;
      const stmt = db.prepare('SELECT * FROM analyses WHERE user_id = ? ORDER BY created_at DESC');
      stmt.bind([userId]);

      const history: any[] = [];
      while (stmt.step()) {
        const row = stmt.getAsObject();
        history.push({
          id: String(row.id),
          userId: String(row.user_id),
          imagePath: String(row.image_path),
          overallScore: Number(row.overall_score),
          visualDesignScore: Number(row.visual_design_score),
          usabilityScore: Number(row.usability_score),
          accessibilityScore: Number(row.accessibility_score),
          layoutScore: Number(row.layout_score),
          typographyScore: Number(row.typography_score),
          colorScore: Number(row.color_score),
          issues: JSON.parse(String(row.issues || '[]')),
          suggestions: JSON.parse(String(row.suggestions || '[]')),
          strengths: JSON.parse(String(row.strengths || '[]')),
          summary: String(row.summary),
          createdAt: String(row.created_at),
        });
      }
      stmt.free();

      res.json({
        success: true,
        message: 'History fetched successfully',
        data: history,
      });
    } catch (err: any) {
      res.status(500).json({ success: false, message: err?.message || 'Server error' });
    }
  });

  // 8. Get Single Analysis by ID
  app.get('/api/analysis/:id', authenticateToken, (req: AuthenticatedRequest, res: Response) => {
    try {
      const userId = req.user?.id;
      const { id } = req.params;

      const stmt = db.prepare('SELECT * FROM analyses WHERE id = ? AND user_id = ?');
      stmt.bind([id, userId]);
      const row = stmt.step() ? stmt.getAsObject() : null;
      stmt.free();

      if (!row) {
        res.status(404).json({ success: false, message: 'Analysis report not found' });
        return;
      }

      const result = {
        id: String(row.id),
        userId: String(row.user_id),
        imagePath: String(row.image_path),
        overallScore: Number(row.overall_score),
        visualDesignScore: Number(row.visual_design_score),
        usabilityScore: Number(row.usability_score),
        accessibilityScore: Number(row.accessibility_score),
        layoutScore: Number(row.layout_score),
        typographyScore: Number(row.typography_score),
        colorScore: Number(row.color_score),
        issues: JSON.parse(String(row.issues || '[]')),
        suggestions: JSON.parse(String(row.suggestions || '[]')),
        strengths: JSON.parse(String(row.strengths || '[]')),
        summary: String(row.summary),
        createdAt: String(row.created_at),
      };

      res.json({
        success: true,
        message: 'Analysis report retrieved successfully',
        data: result,
      });
    } catch (err: any) {
      res.status(500).json({ success: false, message: err?.message || 'Server error' });
    }
  });

  // 9. Delete Analysis by ID
  app.delete('/api/analysis/:id', authenticateToken, (req: AuthenticatedRequest, res: Response) => {
    try {
      const userId = req.user?.id;
      const { id } = req.params;

      const stmtSelect = db.prepare('SELECT image_path FROM analyses WHERE id = ? AND user_id = ?');
      stmtSelect.bind([id, userId]);
      const row = stmtSelect.step() ? stmtSelect.getAsObject() : null;
      stmtSelect.free();

      if (!row) {
        res.status(404).json({ success: false, message: 'Analysis not found' });
        return;
      }

      // Delete file from uploads if local
      const relativePath = String(row.image_path).replace('/uploads/', '');
      const fullPath = path.join(UPLOADS_DIR, relativePath);
      if (fs.existsSync(fullPath)) {
        try {
          fs.unlinkSync(fullPath);
        } catch (e) {
          console.error('Failed to delete image file:', e);
        }
      }

      db.run('DELETE FROM analyses WHERE id = ? AND user_id = ?', [id, userId]);
      saveDb();

      res.json({ success: true, message: 'Analysis report deleted successfully' });
    } catch (err: any) {
      res.status(500).json({ success: false, message: err?.message || 'Server error' });
    }
  });

  // 10. User Profile & Dashboard Stats
  app.get('/api/users/profile', authenticateToken, (req: AuthenticatedRequest, res: Response) => {
    try {
      const userId = req.user?.id;

      const stmtUser = db.prepare('SELECT id, name, email, created_at FROM users WHERE id = ?');
      stmtUser.bind([userId]);
      const user = stmtUser.step() ? stmtUser.getAsObject() : null;
      stmtUser.free();

      if (!user) {
        res.status(404).json({ success: false, message: 'User not found' });
        return;
      }

      const stmtAnalyses = db.prepare('SELECT * FROM analyses WHERE user_id = ? ORDER BY created_at DESC');
      stmtAnalyses.bind([userId]);

      const analyses: any[] = [];
      let totalScoreSum = 0;
      let bestScore = 0;

      while (stmtAnalyses.step()) {
        const row = stmtAnalyses.getAsObject();
        const score = Number(row.overall_score);
        totalScoreSum += score;
        if (score > bestScore) bestScore = score;

        analyses.push({
          id: String(row.id),
          userId: String(row.user_id),
          imagePath: String(row.image_path),
          overallScore: score,
          visualDesignScore: Number(row.visual_design_score),
          usabilityScore: Number(row.usability_score),
          accessibilityScore: Number(row.accessibility_score),
          layoutScore: Number(row.layout_score),
          typographyScore: Number(row.typography_score),
          colorScore: Number(row.color_score),
          issues: JSON.parse(String(row.issues || '[]')),
          suggestions: JSON.parse(String(row.suggestions || '[]')),
          strengths: JSON.parse(String(row.strengths || '[]')),
          summary: String(row.summary),
          createdAt: String(row.created_at),
        });
      }
      stmtAnalyses.free();

      const totalAnalyses = analyses.length;
      const averageScore = totalAnalyses > 0 ? Math.round(totalScoreSum / totalAnalyses) : 0;

      res.json({
        success: true,
        message: 'Profile and statistics retrieved',
        data: {
          user: {
            id: String(user.id),
            name: String(user.name),
            email: String(user.email),
            createdAt: String(user.created_at),
          },
          stats: {
            totalAnalyses,
            averageScore,
            bestScore,
            recentAnalyses: analyses.slice(0, 5),
          },
        },
      });
    } catch (err: any) {
      res.status(500).json({ success: false, message: err?.message || 'Server error' });
    }
  });

  // 11. Update Profile
  app.put('/api/users/profile', authenticateToken, (req: AuthenticatedRequest, res: Response) => {
    try {
      const userId = req.user?.id;
      const { name } = req.body;

      if (!name || !name.trim()) {
        res.status(400).json({ success: false, message: 'Name cannot be empty' });
        return;
      }

      db.run('UPDATE users SET name = ? WHERE id = ?', [name.trim(), userId]);
      saveDb();

      const stmt = db.prepare('SELECT id, name, email, created_at FROM users WHERE id = ?');
      stmt.bind([userId]);
      const user = stmt.step() ? stmt.getAsObject() : null;
      stmt.free();

      res.json({
        success: true,
        message: 'Profile updated successfully',
        data: {
          id: String(user?.id),
          name: String(user?.name),
          email: String(user?.email),
          createdAt: String(user?.created_at),
        },
      });
    } catch (err: any) {
      res.status(500).json({ success: false, message: err?.message || 'Server error' });
    }
  });

  // Vite Middleware in Development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*all', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`AI UI/UX Critics Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();

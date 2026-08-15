# AI UI/UX Critics 🎨✨

> "AI-powered design feedback for better digital experiences."

AI UI/UX Critics is a modern full-stack SaaS application that allows designers, developers, and product managers to upload screenshots of web interfaces, dashboards, landing pages, and mobile applications, and receive instant, structured UI/UX feedback powered by Groq Vision AI.

---

## 🌟 Features

- **Multimodal AI UI Review**: Analyzes UI screenshots across 12 design dimensions using Groq Vision AI.
- **Detailed Scoring Breakdown**: Scores for Visual Design, Usability, Accessibility, Layout, Typography, and Color.
- **Interactive Data Visualizations**: Recharts Radar Charts and Score Comparison Bar Charts.
- **Prioritized Issues & Suggestions**: Detects visual defects, WCAG AA contrast issues, and actionable recommendations with severity/priority badges.
- **Persistent Analysis History**: Complete history stored securely in SQLite database.
- **Real JWT Authentication**: Secure user registration, password hashing with bcrypt, protected routes, and profile management.
- **SaaS Dashboard**: Calculates real-time stats including total analyses, average score, and best score.

---

## 🛠️ Technology Stack

### Frontend
- **Framework**: React 19 + Vite
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Routing**: React Router v7
- **Data Visualizations**: Recharts
- **Icons**: Lucide React

### Backend
- **Node.js Express Server**: Port 3000 entry point with Vite middleware
- **Python FastAPI Backend**: Included in `backend/` for standalone local Python run
- **Database**: SQLite (`ui_critic.db`)
- **Authentication**: JWT & bcrypt password hashing
- **File Uploads**: Multer / python-multipart
- **AI Integration**: Groq API (`qwen/qwen3.6-27b`)

---

## 📁 Project Structure

```text
ai-ui-ux-critics/
├── server.ts                 # Full-stack Express & Vite entry point
├── package.json
├── tsconfig.json
├── vite.config.ts
├── .env.example
├── README.md
├── src/
│   ├── components/           # Navbar, Footer, Sidebar, ProtectedRoute
│   ├── context/              # AuthContext with JWT management
│   ├── db/                   # SQLite Database initialization
│   ├── layouts/              # DashboardLayout wrapper
│   ├── pages/                # Landing, Login, Register, Dashboard, NewAnalysis, Loading, Report, History, Profile, 404
│   ├── services/             # API client & Groq Service
│   ├── types/                # TypeScript interfaces
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
└── backend/                  # Python FastAPI standalone backend
    ├── app/
    │   ├── api/              # Auth, Analysis, History, Users routers
    │   ├── core/             # Security & Config settings
    │   ├── database/         # SQLAlchemy engine
    │   ├── models/           # User & Analysis ORM models
    │   ├── schemas/          # Pydantic data schemas
    │   └── services/         # Groq Vision service
    └── requirements.txt
```

---

## ⚙️ Environment Variables

Create a `.env` file based on `.env.example`:

```env
# Groq API Key for Vision AI UI/UX analysis
GROQ_API_KEY="your_groq_api_key_here"

# JWT Secret Key for token signing
JWT_SECRET="your_jwt_secret_key"

# Database Connection
DATABASE_URL="sqlite:///./ui_critic.db"

# API Base URL for Frontend
VITE_API_BASE_URL="/api"
```

---

## 🚀 How to Run

### Web Application (Cloud Run / Node Express + Vite)

```bash
# Install dependencies
npm install

# Start development server on port 3000
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

### Optional Python FastAPI Backend

```bash
cd backend

# Create & activate virtual environment
python -m venv venv
# On Windows PowerShell:
.\venv\Scripts\Activate
# On Linux/macOS:
# source venv/bin/activate

# Install requirements
pip install -r requirements.txt

# Run Uvicorn server (from inside backend/ folder)
uvicorn app.main:app --reload --port 8000
```

---

## 📡 API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Register new user account |
| `POST` | `/api/auth/login` | Authenticate user & get JWT token |
| `GET` | `/api/auth/me` | Fetch authenticated user data |
| `POST` | `/api/auth/logout` | Terminate session |
| `POST` | `/api/analysis/analyze` | Upload screenshot & run Groq Vision AI analysis |
| `GET` | `/api/analysis/history` | Retrieve user's past analysis reports |
| `GET` | `/api/analysis/:id` | Fetch specific analysis report |
| `DELETE` | `/api/analysis/:id` | Delete an analysis report |
| `GET` | `/api/users/profile` | Get user profile and dashboard statistics |
| `PUT` | `/api/users/profile` | Update user name |
| `GET` | `/api/health` | API health check |

---

## 📄 License

Apache-2.0 License. Built for **AI UI/UX Critics**.

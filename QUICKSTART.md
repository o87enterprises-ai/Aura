# Aura Astrology App - Quick Start Guide

A modern astrology application with cinematic UI featuring birth chart calculations and astrological insights.

## 🚀 Quick Start

### Prerequisites
- **Node.js 18+** installed ([Download](https://nodejs.org/))
- **npm** or **yarn** package manager
- **Git** (for cloning the repository)

### One-Command Setup

Run the automated setup script from the project root:

```bash
./quickstart.sh
```

This script will:
- ✅ Verify Node.js version
- ✅ Install backend dependencies
- ✅ Install frontend dependencies
- ✅ Build the frontend application
- ✅ Provide next steps

### Manual Installation & Setup

If you prefer manual setup or the script fails:

1. **Clone the repository** (if not already cloned):
```bash
git clone <your-repository-url>
cd astro-tool-app
```

2. **Install backend dependencies**:
```bash
cd backend
npm install
```

3. **Install frontend dependencies**:
```bash
cd ../frontend
npm install
```

4. **Build the frontend**:
```bash
npm run build
```

5. **Start development servers** (in separate terminals):

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
# or: nodemon server.js
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

The application will be available at:
- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:3001

## 📱 Features

- **Cinematic Intro Sequence** - Beautiful animated introduction
- **Birth Data Collection** - Intuitive form for birth information
- **Astrology Dashboard** - Overview of Sun, Moon, and Rising signs
- **Interactive Chart Wheel** - Visual birth chart representation
- **Astrological Index** - Searchable terminology database
- **Responsive Design** - Works seamlessly on desktop and mobile

## 🛠 Development Scripts

### Frontend Commands
```bash
cd frontend

# Start development server (with hot-reload)
npm run dev

# Build for production
npm run build

# Start production server
npm run start

# Run linting
npm run lint
```

### Backend Commands
```bash
cd backend

# Start with nodemon (auto-reload on changes)
npm run dev

# Start server directly
node server.js

# Run tests
npm test
```

## 🌐 API Endpoints

The backend API provides the following endpoints:

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/` | Health check - returns "Astrology API running" |
| `GET` | `/api/chart` | Chart calculation endpoints |
| `POST` | `/api/chart/*` | Chart data operations |

Full API documentation available in `backend/routes/`

## 📁 Project Structure

```
astro-tool-app/
├── backend/
│   ├── server.js              # Express server entry point
│   ├── routes/
│   │   └── chart.js           # Chart API routes
│   ├── controllers/           # Request handlers
│   ├── services/              # Business logic
│   ├── data/                  # Data utilities
│   ├── ephe/                  # Ephemeris data
│   └── package.json           # Backend dependencies
│
├── frontend/
│   ├── app/
│   │   ├── layout.tsx         # Root layout with fonts and metadata
│   │   ├── page.tsx           # Main application component
│   │   └── globals.css        # Global styles and animations
│   ├── components/            # React components
│   ├── hooks/                 # Custom React hooks
│   ├── utils/astrology/
│   │   ├── chartCalculator.ts # Birth chart calculation logic
│   │   ├── interpretationEngine.ts # AI-powered insights
│   │   └── data.ts            # Astronomical data constants
│   ├── types/
│   │   └── astrology.ts       # TypeScript type definitions
│   ├── public/                # Static assets
│   ├── package.json           # Frontend dependencies
│   ├── tailwind.config.ts     # Tailwind CSS configuration
│   └── tsconfig.json          # TypeScript configuration
│
├── quickstart.sh              # Automated setup script
└── QUICKSTART.md              # This guide
```

## 🎨 UI Flow

The application follows a 5-stage experience:
1. **Intro** - Cinematic animation sequence
2. **Onboarding** - Collect birth details
3. **Dashboard** - Astrology overview
4. **Chart** - Interactive visualization
5. **Index** - Terminology search

## 🔧 Troubleshooting

### Common Issues

**Node.js Version Error**
```
❌ Node.js version too old
```
**Solution:** Upgrade to Node.js 18+ from [nodejs.org](https://nodejs.org/)

**Dependencies Installation Failed**
```
❌ npm install failed
```
**Solutions:**
- Clear npm cache: `npm cache clean --force`
- Delete `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Check your internet connection

**Port Already in Use**
```
Error: listen EADDRINUSE: address already in use :::3000
```
**Solutions:**
- Kill the process: `lsof -ti:3000 | xargs kill -9`
- Use a different port: `PORT=3001 npm run dev`

**Build Fails**
```
❌ Build failed
```
**Solutions:**
- Check for TypeScript errors: `npx tsc --noEmit`
- Run linting: `npm run lint`
- Clear `.next` cache: `rm -rf .next`

### Environment Variables

Create a `.env` file in the `backend/` directory for configuration:

```env
PORT=3001
NODE_ENV=development
```

Create a `.env.local` file in the `frontend/` directory:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

## 🧪 Testing

```bash
# Run backend tests
cd backend
npm test

# Run frontend tests (if configured)
cd frontend
npm test
```

## 🔧 Customization

### Adding New Features
- Modify `app/page.tsx` for UI changes
- Update astrology logic in `utils/astrology/`
- Add new types in `types/astrology.ts`

### Theming
Colors and styling are defined in:
- `tailwind.config.ts` - Custom color palette
- `globals.css` - CSS variables and animations

## 📈 Next Steps

- [ ] Connect to astrology calculation backend
- [ ] Add user authentication
- [ ] Implement chart sharing
- [ ] Add additional astrological features

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch
3. Commit changes
4. Push to the branch
5. Open a pull request

## 📄 License

This project is licensed under the MIT License.
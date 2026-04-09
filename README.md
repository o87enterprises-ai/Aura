# 🌟 Aura Astrology App

A modern astrology application with cinematic UI featuring birth chart calculations and astrological insights.

![Next.js](https://img.shields.io/badge/Next.js-16.1.6-black?logo=next.js)
![React](https://img.shields.io/badge/React-19.2.3-61dafb?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178c6?logo=typescript)
![Node.js](https://img.shields.io/badge/Node.js-18+-339933?logo=node.js)

## 🚀 Quick Start

Get up and running in seconds with our automated setup script:

```bash
./quickstart.sh
```

This will install all dependencies, build the frontend, and guide you through starting the application.

For detailed instructions, see the **[Quick Start Guide](QUICKSTART.md)**.

## 📱 Features

- **Cinematic Intro Sequence** - Beautiful animated introduction
- **Birth Data Collection** - Intuitive form for birth information
- **Astrology Dashboard** - Overview of Sun, Moon, and Rising signs
- **Interactive Chart Wheel** - Visual birth chart representation
- **Astrological Index** - Searchable terminology database
- **Responsive Design** - Works seamlessly on desktop and mobile

## 🏗️ Architecture

```
┌─────────────┐         ┌──────────────┐
│  Frontend   │  HTTP   │   Backend    │
│  (Next.js)  │ ◄─────► │  (Express)   │
│  Port 3000  │         │  Port 3001   │
└─────────────┘         └──────────────┘
```

- **Frontend:** Next.js 16 with React 19, TypeScript, Tailwind CSS, Framer Motion
- **Backend:** Express.js with Swiss ephemeris for astronomical calculations
- **API:** RESTful endpoints for chart calculations and data

## 📦 Tech Stack

### Frontend
- Next.js 16.1.6
- React 19.2.3
- TypeScript 5.x
- Tailwind CSS 4
- Framer Motion
- Chart.js
- Redux Toolkit

### Backend
- Express.js
- Swiss Ephemeris (swisseph)
- Stripe integration
- RevenueCat API

## 🛠️ Development

### Prerequisites
- Node.js 18+
- npm or yarn

### Manual Setup

1. **Install dependencies:**
```bash
cd backend && npm install
cd ../frontend && npm install
```

2. **Start backend:**
```bash
cd backend
npm run dev
```

3. **Start frontend (new terminal):**
```bash
cd frontend
npm run dev
```

4. **Open your browser:**
- Frontend: http://localhost:3000
- Backend: http://localhost:3001

## 📖 Documentation

- **[Quick Start Guide](QUICKSTART.md)** - Complete setup and usage instructions
- **[Frontend README](frontend/README.md)** - Next.js specific documentation

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Swiss Ephemeris for astronomical calculations
- Next.js team for the amazing framework
- All contributors and supporters

---

**Built with ✨ and stardust**

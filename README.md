# 🎓 Campus Utility & Student Toolkit

> A 100% static, client-side in-browser student toolkit built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Lucide React**.

![Campus Toolkit Overview](https://img.shields.sh/badge/Next.js-14-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css)
![Zero Backend](https://img.shields.io/badge/Backend-Zero_Server-emerald?style=for-the-badge)

---

## ⚡ Key Features & Mini-Tools

1. **📚 Attendance Goal Calculator**: Input present & total classes alongside target quota percentage (default 75%). Computes real-time classes needed or leeway remaining.
2. **🎓 GPA / CGPA Calculator**: Interactive course table with add/remove rows, credit weightage, and instant quality point average calculation.
3. **🔄 JSON / CSV Text Converter**: Dual side-by-side textareas for instant two-way client-side conversion with one-click clipboard copying.
4. **⏱️ Offline Pomodoro Study Timer**: Customizable focus countdown timer with Web Audio API chime sounds and study task checklist.

---

## 🏗️ Architecture Highlights

- **Static Modular Engine**: Registered via a single configuration array in `src/config/tools.ts`.
- **Pure Client-Side State**: Preferences, saved course lists, and attendance metrics are persisted locally using browser `localStorage`.
- **Zero API Routes / Database**: Works completely offline after initial load.
- **Workshop Ready**: Includes 3 deliberate starter issues for open-source PR workshops.

---

## 🛠️ Quick Start

```bash
# Clone the repository
git clone https://github.com/Adarsh240-feb/WareHouse-Hub.git
cd WareHouse-Hub

# Install dependencies
npm install

# Run local development server
npm run dev

# Export static production bundle
npm run build
```

Open [http://localhost:3000](http://localhost:3000) to view the application in your browser.

---

## 🤝 Contributing & Workshop PRs

See [CONTRIBUTING.md](file:///c:/Users/HP/Project%203/CONTRIBUTING.md) for instructions on creating new static tools and solving embedded starter issues.

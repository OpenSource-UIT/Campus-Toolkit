# Contributing to Campus Utility Toolkit

Welcome to the **Campus Utility & Student Toolkit** open-source project! This repository is designed to be 100% static, client-side, and modular. All student data, preferences, and calculations run in-browser without any database or backend server.

---

## 🛠️ Project Tech Stack

- **Framework**: Next.js 14 (App Router, Static Export)
- **Language**: TypeScript
- **Styling**: Tailwind CSS & Glassmorphism
- **Icons**: Lucide React
- **State**: React Hooks + Browser `localStorage`

---

## 🎯 Starter Issues for Workshop PRs

If you are participating in an open-source workshop or hackathon, here are 3 starter issues embedded in the project ready for your Pull Requests. Each issue is a real, reproducible bug that lives in the current codebase — pick one, fix it, and open a PR!

### Issue 1: Attendance Goal Calculator Displays `NaN%`

**Affected files:** `src/utils/calculators.ts` (the `calculateAttendance` function) and `src/components/tools/AttendanceCalculator.tsx`.

When a user opens the Attendance Calculator and leaves the **Total Classes** field at its default value of `0` (or manually types `0`), the calculator attempts to divide the number of attended classes by zero. Because JavaScript evaluates `0 / 0` as `NaN`, the result that gets rendered on screen is the string `NaN%` instead of a meaningful percentage. This is confusing for end users who expect either a clean `0.0%` or a friendly warning telling them to enter a valid number of total classes first.

### Issue 2: GPA Calculator Allows Negative Credit Inputs

**Affected files:** `src/utils/calculators.ts` (the `calculateGpa` function) and `src/components/tools/GpaCalculator.tsx`.

The GPA Calculator currently does not validate whether the credit value entered for each course is a positive number. A user can type a negative value like `-3` into the credits field, and the calculator will happily accept it. This leads to incorrect and misleading GPA results because the weighted average formula multiplies each course's grade points by its credit value — a negative credit effectively subtracts from the total credit count and corrupts the entire calculation. In extreme cases, total credits can sum to zero or a negative number, producing `Infinity` or `NaN` in the final GPA output.

### Issue 3: CSV-to-JSON Converter Crashes on Trailing Empty Lines

**Affected files:** `src/utils/converters.ts` (the `csvToJson` function) and `src/components/tools/JsonCsvConverter.tsx`.

When a user pastes CSV content that contains trailing newlines or blank lines at the end (which is extremely common when copying from spreadsheets or text editors), the converter crashes with a runtime `TypeError`. The root cause is that the `csvToJson` function splits the input string using `split('\n')`, which produces empty strings (`""`) for every trailing newline. The code then tries to split each of these empty strings by commas and map the resulting values to header keys. Since an empty line produces an array of empty values that do not align with the headers, accessing properties on `undefined` throws an error and the entire conversion fails.


---

## 🚀 How to Add & Register a New Modular Tool

Adding a new mini-tool to the Campus Toolkit is simple thanks to our static configuration architecture (`src/config/tools.ts`).

### Step 1: Create the Component
Create a new React Client Component in `src/components/tools/<YourToolName>.tsx`.

```tsx
'use client';

import React from 'react';

export default function GradePredictor() {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-slate-100">Final Grade Predictor</h2>
      <p className="text-sm text-slate-400">Calculate required final exam score to achieve target grade.</p>
      {/* Tool inputs & UI logic */}
    </div>
  );
}
```

### Step 2: Register Tool in `src/config/tools.ts`
Open `src/config/tools.ts` and add your tool metadata to the `TOOLS_CONFIG` array:

```typescript
{
  id: 'grade-predictor',
  name: 'Final Grade Predictor',
  shortDescription: 'Calculate required final exam score to achieve desired letter grade.',
  fullDescription: 'Input current assignment scores and syllabus weightage to calculate target final exam grade.',
  category: 'Academics',
  icon: 'Calculator',
  badge: 'New',
  componentKey: 'GradePredictor',
}
```

### Step 3: Map Component in `src/app/page.tsx`
Import your component in `src/app/page.tsx` and register it in `COMPONENT_MAP`:

```tsx
import GradePredictor from '@/components/tools/GradePredictor';

const COMPONENT_MAP: Record<string, React.ComponentType> = {
  // ... existing components
  GradePredictor: GradePredictor,
};
```

That's it! Your tool will automatically appear in the workspace navigation ribbon, category filters, and search bar.

---

## ⚙️ Local Development Setup

1. **Clone the repository**:
   ```bash
   git clone https://github.com/Adarsh240-feb/WareHouse-Hub.git
   cd WareHouse-Hub
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start local development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Verify static production build**:
   ```bash
   npm run build
   ```

---

## 📜 Pull Request Guidelines

1. Create a feature branch for your fix or new tool: `git checkout -b fix/attendance-nan-bug` or `feature/grade-predictor`.
2. Commit your changes with clear messages.
3. Test your changes locally (`npm run build` should pass with zero errors).
4. Submit a Pull Request targeting `main`.

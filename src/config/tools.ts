export interface ToolConfig {
  id: string;
  name: string;
  shortDescription: string;
  fullDescription: string;
  category: 'Academics' | 'Productivity' | 'Developer';
  icon: 'Calculator' | 'GraduationCap' | 'FileCode' | 'Timer';
  badge?: string;
  componentKey: string;
}

export const TOOLS_CONFIG: ToolConfig[] = [
  {
    id: 'attendance-calculator',
    name: 'Attendance Goal Calculator',
    shortDescription: 'Track class attendance and calculate classes needed to reach target percentage.',
    fullDescription: 'Real-time attendance planner. Input present & total classes alongside target goal (default 75%) to determine how many consecutive classes you must attend or how many you can skip safely.',
    category: 'Academics',
    icon: 'Calculator',
    badge: 'Essential',
    componentKey: 'AttendanceCalculator',
  },
  {
    id: 'gpa-calculator',
    name: 'GPA / CGPA Calculator',
    shortDescription: 'Interactive course table with instant weighted grade point average calculation.',
    fullDescription: 'Add or remove course rows, set credit weights, and calculate semester GPA or cumulative CGPA instantly in real-time with browser storage saving.',
    category: 'Academics',
    icon: 'GraduationCap',
    badge: 'Popular',
    componentKey: 'GpaCalculator',
  },
  {
    id: 'json-csv-converter',
    name: 'JSON / CSV Text Converter',
    shortDescription: 'Instant client-side two-way format conversion between JSON strings and CSV data.',
    fullDescription: 'Fast, secure in-browser text converter for developer tasks and data analysis. Zero server uploading, featuring live conversion & one-click clipboard copy.',
    category: 'Developer',
    icon: 'FileCode',
    badge: 'Utility',
    componentKey: 'JsonCsvConverter',
  },
  {
    id: 'pomodoro-timer',
    name: 'Offline Pomodoro Timer',
    shortDescription: 'Customizable study & break countdown timer with Web Audio API sound alert.',
    fullDescription: 'Boost focus with custom work intervals (25m), short breaks (5m), and long breaks (15m). Runs completely offline with Web Audio chime toggles.',
    category: 'Productivity',
    icon: 'Timer',
    badge: 'Focus',
    componentKey: 'PomodoroTimer',
  },
];

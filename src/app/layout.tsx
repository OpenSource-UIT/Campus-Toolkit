import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Campus Toolkit | Client-Side Student Productivity Utilities',
  description: '100% in-browser static student toolkit featuring Attendance Goal Calculator, GPA/CGPA Calculator, JSON/CSV Converter, and Offline Pomodoro Timer.',
  keywords: ['student toolkit', 'attendance calculator', 'gpa calculator', 'cgpa', 'pomodoro timer', 'json csv converter', 'campus utility'],
  authors: [{ name: 'Campus Toolkit Team' }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🎓</text></svg>" />
      </head>
      <body className="antialiased text-slate-900 bg-slate-50 min-h-screen selection:bg-indigo-600 selection:text-white">
        {/* Subtle ambient light mesh grid */}
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
          <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-indigo-100/60 rounded-full blur-3xl"></div>
          <div className="absolute top-1/3 -right-40 w-[600px] h-[600px] bg-blue-100/50 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-40 left-1/3 w-[600px] h-[600px] bg-purple-100/40 rounded-full blur-3xl"></div>
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
        </div>

        <div className="relative z-10 min-h-screen flex flex-col">
          {children}
        </div>
      </body>
    </html>
  );
}

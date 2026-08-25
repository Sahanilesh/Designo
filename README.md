# 🎓 Designo — Streamlined LMS Dashboard

> A production-ready, ultra-responsive Learning Management System (LMS) web application engineered directly from the **Designo** Figma design specification.

Built with **Next.js 14 (App Router)**, **React 18**, **TypeScript**, **Tailwind CSS**, **Recharts**, and **Lucide Icons**.

---

## 🌟 Key Features

### 1. 📊 Main Dashboard
- **Welcome Hero**: Personalized greeting (`Hello Harsh 👋 - Let's learn something new today!`) with quick course launch CTA.
- **Recent Enrolled Course**: Highlights active track (*User Experience (UX) Design*) with dynamic progress meter and resume link.
- **Your Favorites**: Category progress cards for *UI/UX Design*, *Web Development*, and *Graphic & Branding*.
- **Interactive Mini Calendar**: Month picker with active event dots and deadline counters.
- **Hours Spent Analytics**: Recharts vertical column chart with daily hours (Mon–Sun), interactive tooltips, and highlighted active peak study day.
- **Performance Gauge**: Custom SVG semi-circular radial meter displaying overall score (**8.8 / 10**), percentiles, and streak trackers.
- **To-Do Checklist**: Task manager with checkbox toggles and instant add-task support.
- **Recent Classes & Live Schedule**: Enrolled courses list with progress bars and live lesson join buttons with Google Meet integrations.

### 2. 📝 Assignments Management
- **Interactive Data Table**:
  - Exact assignments matching Figma: *Conducting User Research*, *Competitive Analysis in FinTech*, *Creating Wireframes & User Flows*, *Usability Testing*, *Developing Visual Identity*, and *Creating a Design System*.
  - Sortable columns: Title, Due Date, Status.
  - Live search filter by keyword or module.
  - Multi-status filter pills (`Done`, `In Progress`, `Pending`).
  - Pagination selector (`Show 5 / 10 / 20 rows`) and page navigation.
- **Assignment Detail & Submission Modal**:
  - View full rubric and instructions.
  - Drag-and-drop file upload zone.
  - Instant status transition to `Done` upon submission with toast feedback.

### 3. 📚 Course Catalog & Syllabus Player
- **Catalog**: Category tabs (*UX/UI Design*, *Web Development*, *Branding*), difficulty filters, and search.
- **Course Detail & Syllabus (`/courses/[id]`)**:
  - Video lesson player with play/pause and progress bar.
  - Expandable module accordion with checkable lesson items that dynamically calculate course completion percentage.
  - Direct instructor chat links and resource downloads.

### 4. 📅 Schedule & Full Calendar
- Month view and Agenda List view switches.
- Previous/Next navigation and "Today" button.
- Color-coded badges for live lectures, assignment deadlines, exams, and 1:1 mentor sessions.
- "Add Event" modal to create study reminders.

### 5. 📈 Learning Analytics
- Time trends and study consistency counters.
- Quiz score progression line chart vs cohort average.
- Subject time distribution donut chart.

### 6. 📝 Notes, 📥 Downloads, 🎓 Exams, ⚙️ Settings
- **Notes**: Study note organizer with tag search and note creation.
- **Download Center**: Downloadable Figma UI kits, PDF cheatsheets, and starter repos with simulated progress bars.
- **Exams**: Curriculum test milestones and an **Interactive Practice Quiz modal** with real-time score computation.
- **Settings**: Student profile manager (Harsh Agrawal), notification toggles, and security tabs.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router, Server & Client Components)
- **Language**: [TypeScript](https://www.typescriptlang.org/) (Strict Mode)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) with centralized design tokens
- **Data Visualizations**: [Recharts](https://recharts.org/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **State & Notifications**: React Context, Custom Toast Notification System

---

## 📂 Project Architecture

```
Designo/
├── src/
│   ├── app/
│   │   ├── layout.tsx                # App shell layout & Toast provider
│   │   ├── page.tsx                  # Home route (renders Dashboard)
│   │   ├── globals.css               # Global typography, tokens & scrollbars
│   │   ├── dashboard/page.tsx        # Main LMS Learner Dashboard
│   │   ├── assignments/page.tsx      # Assignments management table
│   │   ├── courses/                  # Course catalog & dynamic course player
│   │   ├── schedule/page.tsx         # Full interactive calendar
│   │   ├── attendance/page.tsx       # Attendance logs & leave requests
│   │   ├── analytics/page.tsx        # Deep learning analytics & Recharts
│   │   ├── notes/page.tsx            # Notebook & cheatsheets
│   │   ├── download/page.tsx         # Curriculum assets & download simulation
│   │   ├── exams/page.tsx            # Exam portal & interactive quiz modal
│   │   └── settings/page.tsx         # User profile & account preferences
│   ├── components/
│   │   ├── layout/                   # Sidebar, Header, MobileNav, GlobalSearch
│   │   ├── dashboard/                # WelcomeBanner, HoursChart, Gauge, Todos, etc.
│   │   ├── assignments/              # AssignmentTable, AssignmentModal
│   │   ├── courses/                  # CourseCard, VideoPlayer, Syllabus
│   │   └── ui/                       # Toast, Modal, Buttons, Badges
│   ├── context/                      # ToastContext
│   ├── data/                         # Realistic datasets for LMS entities
│   ├── lib/
│   │   ├── api/                      # Simulated API services with async latency
│   │   └── utils.ts                  # Classnames merging & formatters
│   └── types/                        # Full TypeScript interfaces
```

---

## 🚀 Running Locally

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

3. **Build for Production**:
   ```bash
   npm run build
   npm start
   ```

---

## 🌐 Deploy to Vercel

The application is structured for 1-click zero-config deployment to **Vercel**:
1. Push the code to a GitHub repository.
2. Import the project on [vercel.com](https://vercel.com).
3. Framework preset will automatically detect **Next.js**.
4. Click **Deploy**.

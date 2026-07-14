<div align="center">
  <br/>
  <img src="https://img.shields.io/badge/EduManage%20Pro-v1.0.0-4f46e5?style=for-the-badge&logo=google-chart&logoColor=white" alt="Version"/>
  <img src="https://img.shields.io/badge/Status-Production-10b981?style=for-the-badge" alt="Status"/>
  <img src="https://img.shields.io/badge/License-MIT-f59e0b?style=for-the-badge" alt="License"/>
  <br/><br/>
</div>

# 🏫 EduManage Pro — Education Management Platform

A comprehensive, feature-rich educational institution management platform built with vanilla HTML, CSS, and JavaScript. Features an interactive admin dashboard, student management, attendance tracking, test creation, class scheduling, and communication tools — all in a modern, responsive single-page application.

---

## ✨ Features

### 1. 📊 Admin Dashboard
- Real-time overview of students, batches, attendance, fees, and tests
- Interactive charts (enrollment trends, batch distribution) using Chart.js
- Recent activity feed with timestamps
- Quick actions for common tasks
- Today's schedule overview

### 2. 📚 Course & Batch Management
- Create and manage courses with duration and fee structure
- Organize batches with schedules and assigned faculty
- Faculty profiles with contact info and ratings
- Batch capacity tracking with progress bars
- Status indicators (Active, Full, Upcoming)

### 3. 👨‍🎓 Student Management
- Online admission approval and enrollment forms
- Complete student profiles and academic records
- Search and filter by course, batch, and status
- Attendance and fee status tracking
- Paginated data table with bulk actions

### 4. ✅ Attendance Management
- Mark daily attendance for every batch
- Attendance summary cards (today, week, month, trends)
- Batch-wise attendance grid with student status
- Monthly attendance trend chart
- Quick "Mark All Present" functionality

### 5. 📝 Tests & Study Materials
- Create online tests and mock examinations
- Upload PDFs, videos, notes, and assignments
- AI-powered question generation from uploaded documents
- Performance analysis with detailed result reports
- Material categories (PDF, Video, Assignments, Previous Papers)
- Interactive test cards with status indicators (Upcoming, Live, Completed, Draft)

### 6. 🕐 Class Timetable
- Create weekly and monthly class schedules
- Assign subjects, faculty, classrooms, and timings
- Color-coded subject slots (Physics, Chemistry, Maths, Biology, Tests, Doubt Sessions)
- Week navigation and view toggles
- Easy timetable updates with modals

### 7. 🔔 Communication & Notifications
- Send announcements and important updates
- WhatsApp fee reminders and payment notifications
- Share attendance reports, test results, and student performance
- Broadcast messages to students, parents, and faculty
- Compose area with recipient chips, message types, and attachments
- Notification history with delivery status

---

## 🚀 Tech Stack

| Technology | Purpose |
|------------|---------|
| **HTML5** | Semantic markup structure |
| **CSS3** | Modern styling with CSS custom properties, Flexbox, Grid, animations |
| **JavaScript (Vanilla ES6+)** | All application logic and interactivity |
| **Chart.js 4.4.1** | Interactive data visualizations (line, doughnut, bar, radar charts) |
| **Font Awesome 6.5.1** | Icon library for UI elements |
| **Google Fonts (Inter)** | Typography |

---

## 📁 Project Structure

```
edumanage-pro/
├── index.html          # Main HTML file with all sections and modals
├── styles.css          # Complete stylesheet (~1600 lines)
├── app.js              # Application JavaScript (~600 lines)
├── netlify.toml        # Netlify deployment configuration
├── _redirects          # SPA routing fallback for Netlify
└── README.md           # Project documentation (this file)
```

---

## 🛠️ Setup Instructions

### Option 1: Local Development (No Server Required)

Since this is a static site, you can open it directly in your browser:

```bash
# Clone the repository
git clone https://github.com/ryan1234814/task.git
cd task

# Open directly in browser
open index.html        # macOS
# OR
start index.html       # Windows
# OR
xdg-open index.html    # Linux
```

### Option 2: Local Development with Live Server (Recommended)

For the best development experience with auto-reload:

```bash
# Using Python (built-in)
cd edumanage-pro
python3 -m http.server 8000
# Then open http://localhost:8000 in your browser

# OR using Node.js
npx serve . -p 3000
# Then open http://localhost:3000 in your browser
```

### Option 3: Deploy to Netlify (One-Click)

The project includes `netlify.toml` and `_redirects` files pre-configured for Netlify deployment.

#### Using Netlify Drop (Easiest — No CLI Required)

1. Go to [https://app.netlify.com/drop](https://app.netlify.com/drop)
2. Drag and drop the entire `edumanage-pro/` folder onto the page
3. Your site will be live instantly on a `*.netlify.app` subdomain

#### Using Netlify CLI

```bash
# Install Netlify CLI globally
npm install -g netlify-cli

# Login to your Netlify account
netlify login

# Initialize and deploy
netlify init
netlify deploy --prod --dir=.
```

#### Using Git (Connected Deployment)

1. Push your code to a GitHub repository
2. Log in to [Netlify](https://app.netlify.com/)
3. Click **"Add new site"** → **"Import an existing project"**
4. Connect your GitHub repository (`ryan1234814/task`)
5. Deploy settings are auto-detected from `netlify.toml`:
   - **Build command:** `echo 'Static site — no build step required'`
   - **Publish directory:** `.`
6. Click **"Deploy site"**

### Option 4: Deploy to Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

Or connect your GitHub repo directly on [vercel.com](https://vercel.com/).

### Option 5: Deploy to GitHub Pages

```bash
# Push to GitHub, then:
# Go to Settings → Pages → Source: main branch / root folder
# OR use gh-pages
npm install -g gh-pages
gh-pages -d .
```

---

## 📊 Charts Overview

The dashboard includes four Chart.js visualizations:

| Chart | Type | Location | Data |
|-------|------|----------|------|
| **Enrollment Trends** | Line | Dashboard | Monthly new enrollments & total active students |
| **Batch Distribution** | Doughnut | Dashboard | Student distribution across courses |
| **Attendance Trend** | Bar | Attendance | Weekly attendance percentages |
| **Test Performance** | Radar | Tests & Materials | Subject-wise comparison across batches |

---

## 🎨 Design System

### Colors

| Variable | Value | Usage |
|----------|-------|-------|
| `--primary` | `#4f46e5` | Primary buttons, active states, links |
| `--success` | `#10b981` | Positive changes, paid status, attendance badges |
| `--warning` | `#f59e0b` | Medium attendance, pending status |
| `--danger` | `#ef4444` | Low attendance, overdue status |
| `--accent` | `#8b5cf6` | AI features, special actions |

### Typography

- **Font:** Inter (sans-serif)
- **Headings:** 600–700 weight
- **Body:** 400–500 weight
- **Small text:** 0.72rem–0.82rem for labels, badges, timestamps

### Responsive Breakpoints

| Breakpoint | Target |
|------------|--------|
| 1200px | Large desktop — dashboard goes single column |
| 992px | Desktop — stats grid reduces |
| 768px | Tablet — sidebar becomes off-canvas |
| 480px | Mobile — single column layout |

---

## 🧩 Key Interactive Features

- **Section Navigation:** Click sidebar items to switch between 7 dashboard sections with smooth fade animations
- **Tab Switching:** Courses, Tests, and Materials sections have sub-tabs for organized content
- **Modal Forms:** 7 different modals for adding courses, batches, students, marking attendance, creating tests, scheduling classes, and sending notifications
- **Toast Notifications:** Contextual success messages that auto-dismiss after 3 seconds
- **Attendance Toggle:** Click P/A/L buttons to mark individual student attendance
- **Mark All Present:** One-click to mark all students as present in a batch
- **Timetable Navigation:** Week navigation with chevron buttons
- **Material Filters:** Category-based filtering of study materials
- **Global Search:** Enter to trigger search via the header search bar

---

## 🔐 Demo Credentials

This is a frontend-only demo with simulated data. No login is currently required. All data is static and pre-populated for demonstration purposes.

---

## 📄 License

This project is licensed under the MIT License — see below for details.

```
MIT License

Copyright (c) 2026 EduManage Pro

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.
```

---

<div align="center">
  Made with ❤️ for educational institutions 🏫
</div>

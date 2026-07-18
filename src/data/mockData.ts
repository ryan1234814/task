// ============================================================
// EduManage Pro — Comprehensive Mock Data
// ============================================================

export interface Student {
  id: string;
  name: string;
  initials: string;
  email: string;
  course: string;
  batch: string;
  batchTag: string;
  attendance: number;
  attendanceLevel: 'high' | 'medium' | 'low';
  feesStatus: 'paid' | 'pending' | 'overdue';
}

export const students: Student[] = [
  { id: 'STU-001', name: 'Rahul Sharma', initials: 'RS', email: 'rahul@example.com', course: 'JEE Advanced 2026', batch: 'A1', batchTag: 'a1', attendance: 94, attendanceLevel: 'high', feesStatus: 'paid' },
  { id: 'STU-002', name: 'Priya Patel', initials: 'PP', email: 'priya@example.com', course: 'NEET UG 2026', batch: 'B1', batchTag: 'b1', attendance: 97, attendanceLevel: 'high', feesStatus: 'paid' },
  { id: 'STU-003', name: 'Arjun Kumar', initials: 'AK', email: 'arjun@example.com', course: 'Foundation Course', batch: 'C2', batchTag: 'c2', attendance: 82, attendanceLevel: 'medium', feesStatus: 'pending' },
  { id: 'STU-004', name: 'Sneha Mehta', initials: 'SM', email: 'sneha@example.com', course: 'CBSE Board (11-12)', batch: 'D1', batchTag: 'd1', attendance: 68, attendanceLevel: 'low', feesStatus: 'overdue' },
  { id: 'STU-005', name: 'Vikram Joshi', initials: 'VJ', email: 'vikram@example.com', course: 'JEE Advanced 2026', batch: 'A2', batchTag: 'a2', attendance: 91, attendanceLevel: 'high', feesStatus: 'paid' },
  { id: 'STU-006', name: 'Ananya Reddy', initials: 'AR', email: 'ananya@example.com', course: 'NEET UG 2026', batch: 'B2', batchTag: 'b1', attendance: 88, attendanceLevel: 'high', feesStatus: 'paid' },
  { id: 'STU-007', name: 'Rohit Gupta', initials: 'RG', email: 'rohit@example.com', course: 'JEE Advanced 2026', batch: 'A1', batchTag: 'a1', attendance: 76, attendanceLevel: 'medium', feesStatus: 'pending' },
  { id: 'STU-008', name: 'Kavya Nair', initials: 'KN', email: 'kavya@example.com', course: 'Foundation Course', batch: 'C1', batchTag: 'c2', attendance: 95, attendanceLevel: 'high', feesStatus: 'paid' },
];

export interface Course {
  id: string;
  name: string;
  badge: string;
  badgeClass: string;
  description: string;
  duration: string;
  fee: string;
  batches: number;
  enrollment: number;
}

export const courses: Course[] = [
  { id: '1', name: 'JEE Advanced 2026', badge: 'JEE', badgeClass: 'jee', description: 'Comprehensive preparation for IIT-JEE with advanced problem solving', duration: '12 Months', fee: '₹85,000', batches: 3, enrollment: 78 },
  { id: '2', name: 'NEET UG 2026', badge: 'NEET', badgeClass: 'neet', description: 'Complete NEET preparation with biology focus and mock tests', duration: '12 Months', fee: '₹75,000', batches: 4, enrollment: 92 },
  { id: '3', name: 'Foundation Course (9-10)', badge: 'FOUNDATION', badgeClass: 'foundation', description: 'Build strong fundamentals in Science & Mathematics', duration: '24 Months', fee: '₹45,000', batches: 5, enrollment: 65 },
  { id: '4', name: 'CBSE Board (11-12)', badge: 'CBSE', badgeClass: 'cbse', description: 'Board exam preparation with subject-specialist faculty', duration: '12 Months', fee: '₹55,000', batches: 2, enrollment: 45 },
];

export interface Activity {
  id: number;
  text: string;
  time: string;
  dotClass: string;
}

export const activities: Activity[] = [
  { id: 1, text: '<strong>Rahul Sharma</strong> enrolled in <strong>JEE Advanced 2026</strong>', time: '2 minutes ago', dotClass: 'dot-green' },
  { id: 2, text: '<strong>Batch A2</strong> attendance marked — 92% present', time: '15 minutes ago', dotClass: 'dot-blue' },
  { id: 3, text: '<strong>Physics Test</strong> results published for Batch B1', time: '1 hour ago', dotClass: 'dot-orange' },
  { id: 4, text: '<strong>Fee Reminder</strong> sent to 34 pending students via WhatsApp', time: '2 hours ago', dotClass: 'dot-purple' },
  { id: 5, text: '<strong>New Admission</strong> — Priya Patel approved for Batch C3', time: '3 hours ago', dotClass: 'dot-red' },
  { id: 6, text: '<strong>AI Test Generator</strong> created 25 MCQs for Thermodynamics', time: '5 hours ago', dotClass: 'dot-blue' },
  { id: 7, text: '<strong>SWOT Analysis</strong> completed for Batch A1 — strengths identified', time: '1 day ago', dotClass: 'dot-green' },
];

// Teacher Mock Data
export interface StudyMaterial {
  id: number;
  title: string;
  type: 'pdf' | 'video' | 'assignment' | 'ai-gen';
  desc: string;
  iconClass: string;
}

export const studyMaterials: StudyMaterial[] = [
  { id: 1, title: 'Electrostatics Complete Notes', type: 'pdf', desc: 'Dr. A. Verma · 12 Pages · 2.4 MB', iconClass: 'pdf' },
  { id: 2, title: 'Organic Chemistry — Part 1', type: 'video', desc: 'Mrs. P. Sharma · 45 min · 1080p', iconClass: 'video' },
  { id: 3, title: 'Calculus Practice Set #5', type: 'assignment', desc: 'Prof. R. Gupta · 10 Questions · Due Apr 18', iconClass: 'assignment' },
  { id: 4, title: 'NEET Previous Year Papers (2020-25)', type: 'pdf', desc: 'Compiled · 5 Papers · 18 MB', iconClass: 'pdf' },
  { id: 5, title: 'Biology — Human Physiology', type: 'video', desc: 'Dr. S. Khan · 60 min · 1080p', iconClass: 'video' },
  { id: 6, title: 'AI-Generated: Thermodynamics MCQs', type: 'ai-gen', desc: 'AI Generated · 25 Questions · From uploaded PDF', iconClass: 'ai-gen' },
  { id: 7, title: 'Quantum Mechanics Quick Reference', type: 'pdf', desc: 'Dr. A. Verma · 8 Pages · 1.1 MB', iconClass: 'pdf' },
  { id: 8, title: 'Inorganic Chemistry Flashcards', type: 'ai-gen', desc: 'AI Generated · 50 Cards · Smart Review', iconClass: 'ai-gen' },
];

export interface TeacherTest {
  id: number;
  title: string;
  description: string;
  date: string;
  duration: string;
  questions: number;
  batches: string;
  status: 'upcoming' | 'live' | 'completed' | 'draft';
  attendees?: number;
  avgScore?: string;
}

export const teacherTests: TeacherTest[] = [
  { id: 1, title: 'Weekly Physics Test', description: 'Electrostatics & Current Electricity', date: 'Apr 16, 2026', duration: '60 min', questions: 45, batches: 'Batch A1, A2', status: 'upcoming' },
  { id: 2, title: 'NEET Chemistry Mock', description: 'Organic Chemistry — Full Syllabus', date: 'Apr 14, 2026', duration: '120 min', questions: 90, batches: 'Batch B1, B2', status: 'live', attendees: 34 },
  { id: 3, title: 'Mathematics Mains Test', description: 'Calculus & Algebra', date: 'Apr 12, 2026', duration: '90 min', questions: 60, batches: 'Batch A1', status: 'completed', avgScore: '67%' },
  { id: 4, title: 'Foundation Science Test', description: 'Physics & Chemistry Basics', date: 'Not scheduled', duration: '45 min', questions: 30, batches: 'Batch C2', status: 'draft' },
  { id: 5, title: 'Biology Weekly Assessment', description: 'Genetics & Evolution', date: 'Apr 18, 2026', duration: '45 min', questions: 35, batches: 'Batch B1, B2', status: 'upcoming' },
];

// SWOT Analysis data
export interface SwotData {
  strengths: number[];
  weaknesses: number[];
  opportunities: number[];
  threats: number[];
  labels: string[];
}

export const swotData: SwotData = {
  strengths: [85, 78, 92, 88, 75],
  weaknesses: [30, 45, 25, 40, 35],
  opportunities: [70, 82, 65, 78, 90],
  threats: [40, 30, 45, 25, 35],
  labels: ['Physics', 'Chemistry', 'Mathematics', 'Biology', 'Aptitude'],
};

// Performance trend data
export interface PerformanceData {
  months: string[];
  scores: number[];
  averages: number[];
}

export const performanceData: PerformanceData = {
  months: ['Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr'],
  scores: [62, 68, 75, 71, 82, 88],
  averages: [58, 61, 64, 63, 67, 70],
};

// Student Ranking data
export interface RankEntry {
  rank: number;
  name: string;
  initials: string;
  score: number;
  change: 'up' | 'down' | 'same';
  subject: string;
}

export const rankingData: RankEntry[] = [
  { rank: 1, name: 'Rahul Sharma', initials: 'RS', score: 98.5, change: 'up', subject: 'JEE Advanced' },
  { rank: 2, name: 'Priya Patel', initials: 'PP', score: 96.2, change: 'up', subject: 'NEET UG' },
  { rank: 3, name: 'Kavya Nair', initials: 'KN', score: 94.8, change: 'same', subject: 'Foundation' },
  { rank: 4, name: 'Vikram Joshi', initials: 'VJ', score: 92.1, change: 'up', subject: 'JEE Advanced' },
  { rank: 5, name: 'Ananya Reddy', initials: 'AR', score: 89.7, change: 'down', subject: 'NEET UG' },
  { rank: 6, name: 'Arjun Kumar', initials: 'AK', score: 87.3, change: 'down', subject: 'Foundation' },
  { rank: 7, name: 'Rohit Gupta', initials: 'RG', score: 84.5, change: 'same', subject: 'JEE Advanced' },
  { rank: 8, name: 'Sneha Mehta', initials: 'SM', score: 81.2, change: 'up', subject: 'CBSE Board' },
];

// Daily milestones
export interface Milestone {
  day: number;
  title: string;
  completed: boolean;
  tasks: number;
  totalTasks: number;
}

export const milestones: Milestone[] = [
  { day: 1, title: 'Electrostatics Basics', completed: true, tasks: 5, totalTasks: 5 },
  { day: 2, title: 'Gauss Law Applications', completed: true, tasks: 4, totalTasks: 4 },
  { day: 3, title: 'Electric Potential', completed: true, tasks: 3, totalTasks: 4 },
  { day: 4, title: 'Capacitance', completed: false, tasks: 2, totalTasks: 4 },
  { day: 5, title: 'Current Electricity', completed: false, tasks: 1, totalTasks: 5 },
  { day: 6, title: 'Circuit Analysis', completed: false, tasks: 0, totalTasks: 4 },
  { day: 7, title: 'Revision & Test', completed: false, tasks: 0, totalTasks: 3 },
];

// Subject performance for radar chart
export interface SubjectPerformance {
  subject: string;
  score: number;
  fullScore: number;
  color: string;
}

export const subjectPerformance: SubjectPerformance[] = [
  { subject: 'Physics', score: 85, fullScore: 100, color: '#4f46e5' },
  { subject: 'Chemistry', score: 72, fullScore: 100, color: '#0ea5e9' },
  { subject: 'Mathematics', score: 91, fullScore: 100, color: '#10b981' },
  { subject: 'Biology', score: 78, fullScore: 100, color: '#f59e0b' },
  { subject: 'Aptitude', score: 88, fullScore: 100, color: '#8b5cf6' },
];

// Certificate data
export interface Certificate {
  id: number;
  title: string;
  issueDate: string;
  type: 'achievement' | 'completion' | 'rank';
  description: string;
}

export const certificates: Certificate[] = [
  { id: 1, title: 'Top Performer — Physics', issueDate: 'Mar 2026', type: 'achievement', description: 'Scored highest in Physics among all batches' },
  { id: 2, title: 'Course Completion — JEE Advanced', issueDate: 'Feb 2026', type: 'completion', description: 'Successfully completed 6-month intensive course' },
  { id: 3, title: 'Rank #1 — Monthly Test', issueDate: 'Jan 2026', type: 'rank', description: 'Secured first rank in the monthly cumulative test' },
  { id: 4, title: 'Perfect Attendance — Q1 2026', issueDate: 'Mar 2026', type: 'achievement', description: '100% attendance record for the quarter' },
];

// AI Tools data
export interface AITool {
  id: number;
  name: string;
  description: string;
  icon: string;
  gradient: string;
  features: string[];
}

export const aiTools: AITool[] = [
  {
    id: 1,
    name: 'AI Test Generator',
    description: 'Generate custom tests from uploaded study material using AI',
    icon: 'fa-robot',
    gradient: 'from-violet-600 to-indigo-600',
    features: ['Upload PDF/Notes', 'Auto-generate MCQs', 'Set difficulty level', 'Instant publishing'],
  },
  {
    id: 2,
    name: 'AI Evaluation Engine',
    description: 'Auto-grade subjective answers with intelligent evaluation',
    icon: 'fa-brain',
    gradient: 'from-emerald-500 to-teal-600',
    features: ['Subjective grading', 'Keyword analysis', 'Feedback generation', 'Performance insights'],
  },
  {
    id: 3,
    name: 'Smart Study Planner',
    description: 'AI-powered schedule optimization for each student',
    icon: 'fa-calendar-alt',
    gradient: 'from-amber-500 to-orange-600',
    features: ['Personalized schedules', 'Weakness targeting', 'Progress tracking', 'Adaptive pacing'],
  },
];

// Notifications data
export interface Notification {
  id: number;
  icon: string;
  iconClass: string;
  title: string;
  desc: string;
  time: string;
  status: string;
  statusClass: string;
}

export const notifications: Notification[] = [
  { id: 1, icon: 'fab fa-whatsapp', iconClass: 'notif-whatsapp', title: 'Fee Reminder', desc: 'Sent to 34 pending students', time: 'Today, 10:30 AM · 100% delivered', status: 'Sent', statusClass: 'sent' },
  { id: 2, icon: 'fas fa-bullhorn', iconClass: 'notif-announcement', title: 'Holiday Notice', desc: 'Institute closed on Apr 18 for festival', time: 'Yesterday, 4:00 PM · All notified', status: 'Sent', statusClass: 'sent' },
  { id: 3, icon: 'fas fa-chart-bar', iconClass: 'notif-result', title: 'Test Results Published', desc: 'Physics test results available for Batch A1', time: 'Yesterday, 2:15 PM', status: 'Automated', statusClass: 'automated' },
  { id: 4, icon: 'fas fa-calendar-check', iconClass: 'notif-attendance', title: 'Attendance Alert', desc: 'Sneha Mehta has below 70% attendance', time: 'Apr 12, 9:00 AM', status: 'Automated', statusClass: 'automated' },
  { id: 5, icon: 'fas fa-clock', iconClass: 'notif-schedule', title: 'Schedule Change', desc: 'Batch C2 class moved to Room 302', time: 'Apr 11, 5:30 PM', status: 'Sent', statusClass: 'sent' },
];

// Enrollment chart data
export const enrollmentMonths = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const enrollmentData = [65, 72, 80, 85, 78, 92, 110, 128, 135, 142, 148, 155];

// Batch distribution
export const batchDistribution = {
  labels: ['JEE A1', 'JEE A2', 'NEET B1', 'NEET B2', 'Found. C1', 'Found. C2', 'CBSE D1'],
  data: [42, 38, 45, 40, 35, 50, 28],
  colors: ['#4f46e5', '#818cf8', '#10b981', '#34d399', '#f59e0b', '#fbbf24', '#ef4444'],
};

// Teacher dashboard stats
export const teacherStats = {
  totalStudents: 284,
  activeCourses: 6,
  testsCreated: 18,
  avgScore: 74,
  materialsUploaded: 42,
  aiTestsGenerated: 12,
};

// Student dashboard stats
export const studentStats = {
  testsAttempted: 24,
  avgScore: 82,
  rank: 3,
  studyHours: 142,
  streak: 12,
  improvement: 8,
};

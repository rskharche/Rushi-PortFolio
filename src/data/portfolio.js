// All portfolio content lives here. Edit text, links and lists in this file;
// the components only handle layout.

import {
  LuBell,
  LuBookOpen,
  LuBuilding2,
  LuCalendarDays,
  LuChartColumn,
  LuClipboardCheck,
  LuClipboardList,
  LuCodeXml,
  LuFileText,
  LuGitPullRequest,
  LuGraduationCap,
  LuHeartPulse,
  LuLayoutDashboard,
  LuListChecks,
  LuMapPin,
  LuMegaphone,
  LuMessagesSquare,
  LuNotebookPen,
  LuRecycle,
  LuRocket,
  LuSchool,
  LuSmartphone,
  LuSparkles,
  LuTarget,
  LuUserCheck,
  LuUsers,
  LuWallet,
  LuWrench,
  LuCar,
} from 'react-icons/lu'
import {
  SiAngular,
  SiBootstrap,
  SiClaude,
  SiCss,
  SiDart,
  SiExpress,
  SiFlutter,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiJquery,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from 'react-icons/si'

import profileImg from '../assets/rushi-profile.jpg'
import logoLight from '../assets/logo-light.png'
import logoMark from '../assets/logo-mark.png'
import resume from '../assets/resume.pdf'
import shreeyogImg from '../assets/shreeyog.jpg'

export const assets = { profileImg, logoLight, logoMark, resume }

export const profile = {
  name: 'Rushikesh Kharche',
  firstName: 'Rushikesh',
  role: 'Senior Developer & Team Lead',
  company: 'Abuzz Webtech Pvt Ltd',
  companyShort: 'Abuzz Webtech',
  location: 'Ulhasnagar, Thane, India',
  email: 'rkrushikesh98@gmail.com',
  phone: '+91 97627 57602',
  phoneHref: 'tel:+919762757602',
  github: 'https://github.com/rskharche',
  // Add your LinkedIn profile URL here and it will appear in Contact and the footer.
  linkedin: '',
  resumeFileName: 'Rushikesh-Kharche-Resume.pdf',
}

export const navItems = [
  { id: 'about', label: 'About' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'apps', label: 'Apps' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

export const heroStats = [
  { value: '4+', label: 'Years building production software' },
  { value: '10+', label: 'Projects delivered end to end' },
  { value: '4', label: 'Flutter apps for schools' },
]

export const techMarquee = [
  { name: 'React', icon: SiReact },
  { name: 'Next.js', icon: SiNextdotjs },
  { name: 'Flutter', icon: SiFlutter },
  { name: 'Claude', icon: SiClaude },
  { name: 'Node.js', icon: SiNodedotjs },
  { name: 'TypeScript', icon: SiTypescript },
  { name: 'Dart', icon: SiDart },
  { name: 'Tailwind CSS', icon: SiTailwindcss },
  { name: 'Express', icon: SiExpress },
  { name: 'MySQL', icon: SiMysql },
  { name: 'JavaScript', icon: SiJavascript },
  { name: 'AngularJS', icon: SiAngular },
  { name: 'Git', icon: SiGit },
  { name: 'Vercel', icon: SiVercel },
]

export const aboutFacts = [
  { icon: LuBuilding2, label: 'Current role', value: 'Senior Developer & Team Lead, Abuzz Webtech' },
  { icon: LuGraduationCap, label: 'Education', value: 'B.E. Electrical Engineering · 8.2 CGPA' },
  { icon: LuMapPin, label: 'Based in', value: 'Ulhasnagar, Thane, India' },
  { icon: LuBookOpen, label: 'Currently exploring', value: 'TypeScript, secure coding & app security' },
]

export const expertise = [
  {
    icon: LuUsers,
    title: 'Team Leadership & Delivery',
    description:
      'I lead a team of developers from requirement to release: planning the work, delegating tasks, tracking progress and reviewing code so projects ship on time.',
    tags: ['Planning', 'Delegation', 'Code review', 'Mentoring'],
  },
  {
    icon: LuCodeXml,
    title: 'Full-Stack Web Development',
    description:
      'Fast, scalable web apps and ERP systems built with React, Next.js and Node.js, backed by clean REST APIs and reliable SQL databases.',
    tags: ['React', 'Next.js', 'Node.js', 'REST APIs'],
  },
  {
    icon: LuSmartphone,
    title: 'Mobile App Development',
    description:
      'Cross-platform Flutter apps, including a four-app suite for schools that serves students, parents, teachers and administrators.',
    tags: ['Flutter', 'Dart', 'Mobile UI', 'API integration'],
  },
  {
    icon: LuSparkles,
    title: 'AI-Assisted Engineering',
    description:
      'Claude is part of how the team works on React, Next.js and Flutter projects. We use it to scaffold features, debug, refactor and review code, which leaves more time for decisions that matter.',
    tags: ['Claude', 'Code review', 'Refactoring', 'Faster delivery'],
  },
]

export const leadershipDuties = [
  'Lead the development team day to day and own delivery of every active project',
  'Turn client requirements into clear, well-scoped tasks with owners and deadlines',
  "Delegate work based on each developer's strengths and monitor progress",
  'Review code and set the standards and best practices the team follows',
  'Mentor developers and remove blockers before they slow the team down',
  'Run client demos, requirement discussions and feedback sessions',
]

export const leadershipProcess = [
  { icon: LuTarget, title: 'Plan', text: 'Understand the goal, scope the work and agree on timelines with stakeholders.' },
  { icon: LuClipboardList, title: 'Assign', text: 'Break features into tasks and match each one to the right developer.' },
  { icon: LuListChecks, title: 'Track', text: 'Follow progress daily, flag risks early and keep everyone unblocked.' },
  { icon: LuGitPullRequest, title: 'Review', text: 'Review code for quality, consistency and performance before it ships.' },
  { icon: LuRocket, title: 'Deliver', text: 'Demo to the client, collect feedback and release with confidence.' },
]

// Flutter app suite for schools. The features and the phone-screen preview are
// illustrative: edit them to match what the shipped apps actually do.
export const schoolApps = [
  {
    id: 'student',
    label: 'Student',
    icon: LuGraduationCap,
    tagline: 'Everything a student needs for the school day, in one place.',
    features: [
      { icon: LuCalendarDays, short: 'Timetable', text: 'Daily timetable and class schedule' },
      { icon: LuNotebookPen, short: 'Homework', text: 'Homework and assignments' },
      { icon: LuUserCheck, short: 'Attendance', text: 'Attendance record' },
      { icon: LuChartColumn, short: 'Results', text: 'Exam results and progress' },
      { icon: LuBell, short: 'Notices', text: 'Notices and school events' },
    ],
    screen: {
      highlight: { label: "Today's schedule", value: '6 classes' },
      list: ['Maths · Chapter 4 worksheet', 'Science · Lab record', 'English · Essay draft'],
    },
  },
  {
    id: 'parent',
    label: 'Parent',
    icon: LuUsers,
    tagline: "Keeps parents close to their child's progress, no phone calls needed.",
    features: [
      { icon: LuUserCheck, short: 'Attendance', text: "Child's attendance at a glance" },
      { icon: LuChartColumn, short: 'Reports', text: 'Results and progress reports' },
      { icon: LuWallet, short: 'Fees', text: 'Fee status and payment history' },
      { icon: LuMessagesSquare, short: 'Messages', text: 'Messages from teachers' },
      { icon: LuBell, short: 'Circulars', text: 'Circulars and announcements' },
    ],
    screen: {
      highlight: { label: 'Attendance this month', value: '96%' },
      list: ['Parent-teacher meeting · Saturday', 'Term 2 fee receipt', 'Annual day circular'],
    },
  },
  {
    id: 'teacher',
    label: 'Teacher',
    icon: LuClipboardCheck,
    tagline: 'Cuts classroom admin down to a few taps.',
    features: [
      { icon: LuUserCheck, short: 'Attendance', text: 'Mark attendance for each class' },
      { icon: LuFileText, short: 'Homework', text: 'Assign and review homework' },
      { icon: LuChartColumn, short: 'Marks', text: 'Enter marks and grades' },
      { icon: LuCalendarDays, short: 'Timetable', text: 'Teaching timetable' },
      { icon: LuMegaphone, short: 'Notices', text: 'Send notices to parents' },
    ],
    screen: {
      highlight: { label: 'Next period', value: 'Class 8-B' },
      list: ['Mark attendance · 8-B', 'Review homework · 7-A', 'Unit test marks due Friday'],
    },
  },
  {
    id: 'admin',
    label: 'Admin',
    icon: LuLayoutDashboard,
    tagline: 'One control centre for running the whole school.',
    features: [
      { icon: LuUsers, short: 'People', text: 'Students, staff and class management' },
      { icon: LuCalendarDays, short: 'Calendar', text: 'Timetables and academic calendar' },
      { icon: LuWallet, short: 'Fees', text: 'Fee collection and tracking' },
      { icon: LuChartColumn, short: 'Reports', text: 'Reports and analytics' },
      { icon: LuMegaphone, short: 'Announce', text: 'School-wide announcements' },
    ],
    screen: {
      highlight: { label: "Today's attendance", value: '92%' },
      list: ['New admissions to review', 'Fee reminders queued', 'Monthly report ready'],
    },
  },
]

export const schoolAppStack = ['Flutter', 'Dart', 'REST APIs', 'Node.js', 'Built with Claude']

export const projects = [
  {
    title: 'ShreeYog AutoCare',
    category: 'Business website',
    description:
      'A modern automotive website for bike and car sales, repair, servicing, washing, detailing, brake and tyre services, built for speed and easy enquiries.',
    image: shreeyogImg,
    icon: LuCar,
    tech: ['Next.js', 'React', 'Tailwind CSS'],
    url: 'https://shreeyogautocare.in',
    domain: 'shreeyogautocare.in',
    featured: true,
  },
  {
    title: 'Education ERP',
    category: 'ERP platform',
    description:
      'A complete ERP for schools and colleges covering students, teachers, attendance, timetables, examinations, results and academic reporting.',
    icon: LuSchool,
    tone: 'from-brand-600/40 via-indigo-600/20 to-transparent',
    tech: ['Node.js', 'MySQL', 'jQuery', 'Bootstrap'],
    url: 'https://awthub.com/',
    domain: 'awthub.com',
  },
  {
    title: 'Scrap Carter',
    category: 'Booking platform',
    description:
      'An online scrap-selling platform where users submit scrap details, schedule a pickup, track the booking and get paid, all in one digital workflow.',
    icon: LuRecycle,
    tone: 'from-emerald-500/35 via-teal-600/15 to-transparent',
    tech: ['Node.js', 'MySQL', 'jQuery', 'Bootstrap'],
    url: 'https://scrapilo.com/',
    domain: 'scrapilo.com',
  },
  {
    title: 'SpurthiMeditek Health Services',
    category: 'Healthcare platform',
    description:
      'A health-insurance verification platform that streamlines eligibility checks and claims processing for healthcare providers, insurers and patients.',
    icon: LuHeartPulse,
    tone: 'from-cyan-500/35 via-sky-600/15 to-transparent',
    tech: ['AngularJS', 'Node.js', 'SQL Server', 'jQuery'],
    domain: 'Client project',
  },
]

export const moreProjects = ['OSM Project', 'CRP (RTO process)', 'Matrimony platform', 'School Management ERP']

export const experience = [
  {
    role: 'Senior Developer & Team Lead',
    company: 'Abuzz Webtech Pvt Ltd',
    period: '2022 – Present',
    current: true,
    summary:
      'Started as a developer and grew into leading the team. I now own delivery across web and mobile projects while staying hands-on in the code.',
    highlights: [
      'Lead the development team: project planning, task delegation and performance tracking across all active projects.',
      'Mentor developers and promote best practices, code quality and collaboration across the team.',
      'Build with Claude-assisted workflows across React, Next.js and Flutter projects to ship faster with consistent quality.',
      'Building a Flutter app suite for schools: Student, Parent, Teacher and Admin apps on a shared platform.',
      'Design and integrate RESTful APIs; debug client-side issues and optimize application performance.',
      'Act as the main point of contact for clients: demos, requirement discussions and feedback sessions.',
    ],
  },
]

export const education = [
  {
    degree: "Bachelor's in Electrical Engineering",
    school: 'Kalsekar Technical Campus, New Panvel',
    period: '2019 – 2022',
    note: '8.2 CGPA',
  },
  {
    degree: 'Diploma in Electrical Engineering',
    school: 'S.S. Jondhale Polytechnic, Ambernath',
    period: '2014 – 2019',
  },
]

export const skillGroups = [
  {
    title: 'Frontend',
    icon: LuCodeXml,
    items: [
      { name: 'React', icon: SiReact },
      { name: 'Next.js', icon: SiNextdotjs },
      { name: 'JavaScript (ES6+)', icon: SiJavascript },
      { name: 'TypeScript', icon: SiTypescript },
      { name: 'Tailwind CSS', icon: SiTailwindcss },
      { name: 'AngularJS', icon: SiAngular },
      { name: 'jQuery', icon: SiJquery },
      { name: 'HTML5', icon: SiHtml5 },
      { name: 'CSS3', icon: SiCss },
      { name: 'Bootstrap', icon: SiBootstrap },
    ],
  },
  {
    title: 'Leadership',
    icon: LuUsers,
    items: [
      { name: 'Team leadership' },
      { name: 'Task delegation' },
      { name: 'Code review' },
      { name: 'Mentoring' },
      { name: 'Requirement analysis' },
      { name: 'Client communication' },
      { name: 'Agile collaboration' },
    ],
  },
  {
    title: 'Mobile',
    icon: LuSmartphone,
    items: [
      { name: 'Flutter', icon: SiFlutter },
      { name: 'Dart', icon: SiDart },
      { name: 'Cross-platform UI' },
      { name: 'API integration' },
    ],
  },
  {
    title: 'Backend & Data',
    icon: LuWrench,
    items: [
      { name: 'Node.js', icon: SiNodedotjs },
      { name: 'Express.js', icon: SiExpress },
      { name: 'REST APIs' },
      { name: 'Microsoft SQL Server' },
      { name: 'MySQL', icon: SiMysql },
    ],
  },
  {
    title: 'AI & Tooling',
    icon: LuSparkles,
    items: [
      { name: 'Claude', icon: SiClaude },
      { name: 'Git', icon: SiGit },
      { name: 'GitHub', icon: SiGithub },
      { name: 'Vercel', icon: SiVercel },
      { name: 'Manual testing' },
      { name: 'Playwright (basics)' },
    ],
  },
]

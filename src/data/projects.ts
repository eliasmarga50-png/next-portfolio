import type { Project } from '../types/portfolio'

export const completedProjects = [
  {
    name: 'AI Education Platform',
    description: 'An educational platform designed to help programmers learn technologies such as Flutter, web development, UI/UX, machine learning, and Python.',
    technologies: ['Flutter', 'Dart', 'Node.js', 'Express.js'],
    repository: 'https://github.com/eliasmarga50-png/ai-education-interface',
    status: 'completed',
    statusLabel: 'Completed',
  },
  {
    name: 'Visit Ethiopia Places',
    description: 'A website presenting tourist attractions and destinations in Ethiopia.',
    technologies: ['HTML5', 'CSS3'],
    repository: 'https://github.com/eliasmarga50-png/Visit-Ethiopia-Places',
    status: 'completed',
    statusLabel: 'Completed',
  },
  {
    name: 'Virtual Lab',
    description: 'A digital physical laboratory simulation platform.',
    technologies: ['Next.js', 'Node.js', 'Express.js', 'MongoDB', 'Postman', 'Git', 'GitHub'],
    repository: 'https://github.com/eliasmarga50-png/VirtualLab',
    status: 'completed',
    statusLabel: 'Completed',
  },
  {
    name: 'Khat Platform',
    description: 'A platform connecting farmer representatives, licensed exporters, and international buyers through separate trading workflows.',
    technologies: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Postman', 'Git', 'GitHub'],
    repository: 'https://github.com/eliasmarga50-png/Khat-platform',
    status: 'completed',
    statusLabel: 'Completed',
  },
  {
    name: 'Frontend DevConnect',
    description: 'A React frontend for a real-time developer communication platform with authentication, rooms, messaging, presence, file sharing, and code execution functionality.',
    technologies: ['React', 'Git', 'GitHub'],
    repository: 'https://github.com/eliasmarga50-png/Chat_Applications_Frontend',
    status: 'completed',
    statusLabel: 'Completed',
  },
  {
    name: 'Backend DevConnect',
    description: 'A production-oriented backend for a scalable real-time developer communication platform.',
    technologies: ['Node.js', 'Express.js', 'Socket.IO', 'MongoDB', 'Git', 'GitHub'],
    repository: 'https://github.com/eliasmarga50-png/Chat_Applications',
    status: 'completed',
    statusLabel: 'Completed',
  },
  {
    name: 'Weather Dashboard',
    description: 'A responsive weather dashboard with real-time weather information, a five-day forecast, location search, recent searches, temperature conversion, and AI-related services.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Google APIs', 'Git', 'GitHub'],
    repository: 'https://github.com/eliasmarga50-png/Weather-Dashboard',
    status: 'completed',
    statusLabel: 'Completed',
  },
  {
    name: 'Student Information Management System',
    description: 'A responsive student management system covering students, courses, registrations, attendance, results, fees, library management, and certification.',
    technologies: ['HTML', 'CSS', 'Vanilla JavaScript', 'Git', 'GitHub'],
    repository: 'https://github.com/eliasmarga50-png/University-Student-Information',
    status: 'completed',
    statusLabel: 'Completed',
  },
] satisfies Project[]

export const buildingProjects = [
  {
    name: 'AI-Assisted E-commerce Platform',
    description: 'An online shopping platform connecting buyers and sellers with AI-assisted shopping capabilities.',
    technologies: ['Python', 'Django', 'HTML', 'PostgreSQL'],
    repository: 'https://github.com/eliasmarga50-png/AI_Integrated_Ecommerce_Platform',
    status: 'building',
    statusLabel: 'Currently building',
  },
  {
    name: 'AI Video Editor Interface',
    description: 'A Flutter mobile interface for video generation and automatic editing.',
    technologies: ['Flutter', 'Dart'],
    repository: 'https://github.com/eliasmarga50-png/video_editor_interface',
    status: 'building',
    statusLabel: 'Currently building',
  },
  {
    name: 'Video Editor Backend',
    description: 'A backend application supporting video generation and editing functionality.',
    technologies: ['Node.js', 'Express.js', 'PostgreSQL'],
    repository: 'https://github.com/eliasmarga50-png/video_editor_interface_backend',
    status: 'building',
    statusLabel: 'Currently building',
  },
] satisfies Project[]

export const plannedProjects = [
  {
    name: 'Online Complaint System for Students',
    description: 'A university complaint management platform allowing students to submit academic and campus-related complaints to a committee.',
    technologies: ['Python', 'Django', 'HTML', 'SQLite'],
    repository: 'https://github.com/eliasmarga50-png/Online_Compliant_For_Students',
    status: 'planned',
    statusLabel: 'Planned',
  },
  {
    name: 'Iqub Platform',
    description: 'A platform intended to automate traditional Iqub operations and make payments easier.',
    technologies: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Postman', 'Git', 'GitHub'],
    repository: 'https://github.com/eliasmarga50-png/pro',
    status: 'planned',
    statusLabel: 'Planned',
  },
] satisfies Project[]

export const allProjects: Project[] = [...completedProjects, ...buildingProjects, ...plannedProjects]

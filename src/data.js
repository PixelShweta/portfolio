export const profile = {
  name: 'Shweta S. Ubale',
  first: 'SHWETA',
  last: 'UBALE',
  role: 'Frontend Developer / UI·UX Designer',
  location: 'Pune, Maharashtra, India',
  email: 'pixelperfect.shweta@gmail.com',
  linkedin: 'https://www.linkedin.com/in/shweta-ubale-1227022b2',
  cv: '/Shweta_Ubale_CV.pdf',
}

export const bio = [
  "I design interfaces, then I build them. The Figma file and the React code come from the same pair of hands.",
  "I'm a frontend developer and UI/UX designer from Pune, currently doing my MCA in Software Development. I care most about the parts people never notice: the loading state, the confirm dialog, the socket that quietly reconnects.",
  "Right now I'm shipping full-stack projects in React, TypeScript and Node.js (real-time systems, auth flows, Docker and Azure deployments) while keeping usability and accessibility at the centre.",
]

export const skillTiles = [
  { abbr: 'Re', name: 'React', color: '#61dafb' },
  { abbr: 'Nx', name: 'Next.js', color: '#f4f4f8' },
  { abbr: 'Ts', name: 'TypeScript', color: '#4b8ff0' },
  { abbr: 'Js', name: 'JavaScript', color: '#f7df1e' },
  { abbr: 'Tw', name: 'Tailwind CSS', color: '#38bdf8' },
  { abbr: 'Fg', name: 'Figma', color: '#ff7262' },
  { abbr: 'Fl', name: 'Flutter', color: '#54c5f8' },
  { abbr: 'Nd', name: 'Node.js', color: '#7cc464' },
  { abbr: 'Pg', name: 'PostgreSQL', color: '#7b9cff' },
  { abbr: 'Mg', name: 'MongoDB', color: '#4fcf6a' },
  { abbr: 'Dk', name: 'Docker', color: '#2aa7ff' },
  { abbr: 'Az', name: 'Azure', color: '#3ab4ff' },
]

export const skillGroups = [
  { label: 'Frontend & Mobile', items: 'React · Next.js · TypeScript · JavaScript ES6+ · HTML5 · CSS3 · Tailwind · Flutter · Dart' },
  { label: 'UI/UX', items: 'Wireframing · Interactive prototyping · Figma · User flows · Usability principles' },
  { label: 'Backend & Data', items: 'Node.js · Express · REST APIs · PostgreSQL · Prisma · MongoDB · SQL · Socket.IO' },
  { label: 'DevOps & Cloud', items: 'Git · GitHub · Docker · Azure · Linux/Bash · CI/CD · Nginx' },
]

export const experience = [
  {
    when: 'Dec 2024 – Sep 2025',
    role: 'Frontend Developer & UI/UX Designer',
    org: 'Raj Vidya Kender (Intern)',
    points: [
      'Designed and built 10+ responsive interfaces across mobile and desktop',
      'Integrated REST APIs for dynamic data and real-time state updates',
      'Turned wireframes into production-ready front-end with a cross-functional team',
    ],
  },
]

export const education = [
  { degree: 'Master of Computer Applications (MCA), Software Development', school: 'Sri Balaji University, Pune', when: '2025 – 2027 · In progress' },
  { degree: 'BBA in Computer Applications (BBA-CA)', school: 'Savitribai Phule Pune University', when: 'Completed' },
]

export const projects = [
  {
    no: '01',
    title: 'Hopein',
    kind: 'Full-stack ride-hailing platform',
    tag: 'MCA Final-Year Project',
    stat: { value: '189', label: 'automated backend tests' },
    accent: 'pink',
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Prisma', 'Socket.IO', 'Google Maps'],
    points: [
      'Rider, driver and admin roles: booking, live tracking, OTP trip start, fares, ratings, wallet payments and an admin reporting console.',
      'Real-time dispatch engine that offers rides to the nearest online driver (bounding box + Haversine), widens the radius and times out offers after 20s.',
      'No double bookings: PostgreSQL partial unique indexes and guarded transactional state, proven with race-condition tests.',
      'Live driver location streamed over Socket.IO rooms with REST resync, shipped as a mobile-first installable PWA.',
    ],
  },
  {
    no: '02',
    title: 'The Dead Project Graveyard',
    kind: 'Full-stack web app',
    tag: 'Personal Project',
    stat: { value: 'RIP', label: 'abandoned repos, laid to rest' },
    accent: 'cyan',
    stack: ['React', 'Vite', 'Node.js', 'Express', 'Docker', 'Azure'],
    points: [
      'Sign in with GitHub OAuth and archive abandoned repos as themed "graves", with deletion through the GitHub REST API.',
      'Safety flow for an irreversible action: server-side ownership re-check, type-to-confirm, rate limiting, and a grave only after GitHub confirms.',
      'GitHub token stays server-side; the frontend gets an opaque, expiring bearer token. Dockerised and deployed to Azure Static Web Apps.',
    ],
  },
  {
    no: '03',
    title: 'Leave Management',
    kind: 'Full-stack portal',
    tag: 'Academic Project',
    stat: { value: 'RBAC', label: 'role-based approvals' },
    accent: 'yellow',
    stack: ['React', '.NET', 'MongoDB'],
    points: [
      'End-to-end portal automating employee leave requests and manager approval pipelines.',
      'Role-based access control, MongoDB document schemas and .NET APIs that prevent conflicting bookings.',
    ],
  },
]

export const gallery = [
  { src: '/img/photo1.jpg', caption: 'up in the ghats', rot: -7 },
  { src: '/img/photo2.jpg', caption: 'neon hours', rot: 4 },
  { src: '/img/neon.jpg', caption: 'golden ring', rot: -3 },
  { src: '/img/portrait.jpg', caption: 'golden hour', rot: 6 },
  { src: '/img/selfie.jpg', caption: 'sun & sky', rot: -5 },
]

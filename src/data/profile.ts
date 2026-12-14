/**
 * Single source of truth for portfolio content.
 * Everything here comes from Ayush_Hirpara_Resume_Android_Flutter.pdf.
 * Values marked CONFIG are not in the resume — fill them in, or leave null to hide the link.
 */

export const profile = {
  name: { first: 'Ayush', last: 'Hirpara' },
  role: 'Android & Flutter Developer',
  location: 'Rajkot, Gujarat',
  summary:
    'Android and Flutter developer with 6 months of internship experience building production mobile apps. Hands-on experience with native Android (Kotlin) for Classic Bluetooth communication with IoT devices, along with Flutter plugin development, REST API integration, real-time data handling and responsive UI.',
  seeking: 'Seeking an Android development internship to strengthen native Android skills.',
  languages: ['Gujarati (Native)', 'Hindi (Fluent)', 'English (Intermediate)'],
  softSkills: ['Communication', 'Time Management', 'Quick Learner'],
} as const

export const contact = {
  email: 'ayushpatel1908@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ayush-hirpara-606461302',
  linkedinLabel: 'linkedin.com/in/ayush-hirpara-606461302',
  github: 'https://github.com/ayush-4044',
  githubLabel: 'github.com/ayush-4044',
  /** Subject line pre-filled by the "Start a Project" call to action. */
  projectSubject: 'Project enquiry — via portfolio',
}

export type SkillGroup = {
  id: string
  layer: string
  title: string
  note: string
  items: string[]
}

/** Resume skill groups, ordered as a stack from hardware up to the screen. */
export const skillGroups: SkillGroup[] = [
  {
    id: 'iot',
    layer: 'L1 — Device',
    title: 'IoT & Tools',
    note: 'Where the data starts.',
    items: ['Bluetooth IoT Device Integration', 'Live Sensor Data Handling', 'Git', 'GitHub', 'Android Studio'],
  },
  {
    id: 'native',
    layer: 'L2 — Native',
    title: 'Android (Native)',
    note: 'The radio, the threads, the manifest.',
    items: [
      'Kotlin',
      'Android Studio',
      'Classic Bluetooth (RFCOMM)',
      'BluetoothSocket',
      'Multithreading',
      'BroadcastReceiver',
      'Android Manifest',
      'Logcat Debugging',
      'Gradle Basics',
    ],
  },
  {
    id: 'integration',
    layer: 'L3 — Bridge',
    title: 'Integration',
    note: 'Moving data between worlds.',
    items: [
      'REST APIs',
      'JSON Parsing',
      'Socket Communication',
      'Platform Channels (MethodChannel & EventChannel)',
      'Flutter Plugin Development',
      'Real-Time Data Display',
    ],
  },
  {
    id: 'flutter',
    layer: 'L4 — Interface',
    title: 'Flutter & Dart',
    note: 'What the user actually touches.',
    items: [
      'GetX State Management',
      'Custom Widgets',
      'Material Design 3',
      'Responsive Layouts',
      'Routing & Navigation',
      'Form Validation',
    ],
  },
]

export type Project = {
  id: string
  index: string
  title: string
  kicker: string
  stack: string[]
  /** Resume bullets, lightly split into problem / build for editorial layout. */
  brief: string
  build: string[]
  /** Distribution channel stated on the resume. */
  channel?: string
  /** CONFIG: verified public URL, or null to render no link. */
  url: string | null
  urlLabel?: string
}

export const projects: Project[] = [
  {
    id: 'jar-weight',
    index: '01',
    title: 'Jar Weight Scaling',
    kicker: 'Flutter plugin · Native Android · Classic Bluetooth · IoT',
    stack: ['Flutter Plugin', 'Kotlin', 'Classic Bluetooth (SPP)', 'BluetoothSocket', 'MethodChannel', 'EventChannel'],
    brief:
      "A custom Flutter plugin that connects to a Bluetooth weighing machine and shows the jar's live weight in real time, up to 2 kg.",
    build: [
      'Implemented Classic Bluetooth (SPP) in Kotlin using BluetoothSocket.',
      'Streamed live data to Flutter via MethodChannel and EventChannel.',
      'Added a mock-data mode for testing without hardware.',
    ],
    url: null,
  },
  {
    id: 'skorx',
    index: '02',
    title: 'Skorx',
    kicker: 'Pickleball scoring app · IoT remote',
    stack: ['Flutter', 'Kotlin', 'Classic Bluetooth (RFCOMM)', 'Background threads', 'MethodChannel'],
    brief:
      'A scoring app for singles, doubles and mixed matches with live point tracking, tournament creation, player rankings and match history.',
    build: [
      'Implemented Classic Bluetooth (RFCOMM) in Kotlin with background threads.',
      'Built a MethodChannel bridge to connect a custom two-button (+/−) IoT remote that updates match scores.',
    ],
    channel: 'Google Play Store',
    url: null, // CONFIG: Play Store URL for Skorx
    urlLabel: 'View on Google Play',
  },
  {
    id: 'crocco',
    index: '03',
    title: 'Crocco',
    kicker: 'Project management & communication',
    stack: ['Flutter', 'Dart', 'REST API', 'Socket'],
    brief:
      'A project-management and communication app where clients and users create projects, assign members and collaborate in real time.',
    build: ['Used REST APIs for project data and sockets for real-time collaboration.'],
    channel: 'Google Play Store',
    url: null, // CONFIG: Play Store URL for Crocco
    urlLabel: 'View on Google Play',
  },
  {
    id: 'saffranova',
    index: '04',
    title: 'Saffranova',
    kicker: 'IoT companion app',
    stack: ['Flutter', 'Dart', 'REST API', 'IoT'],
    brief: 'An IoT companion app with a login flow that fetches live device data, such as temperature, and displays it dynamically.',
    build: ['Fetched live device readings through REST APIs.', 'Built the login flow and dynamic data display.'],
    url: null,
  },
  {
    id: 'bookyourev',
    index: '05',
    title: 'Vehicle Rental',
    kicker: 'EV booking app',
    stack: ['Flutter', 'Dart', 'REST API'],
    brief: 'An EV booking app with user authentication, vehicle listings and booking.',
    build: ['Built with ListView, GridView and TabBarView.', 'Implemented proper error handling.'],
    url: 'https://github.com/ayush-4044/BookYourEV-master',
    urlLabel: 'github.com/ayush-4044/BookYourEV-master',
  },
]

export type Role = {
  title: string
  org: string
  period: string
  points: string[]
}

export const experience: Role[] = [
  {
    title: 'Flutter Developer Intern',
    org: '8dots Technology',
    period: 'Feb 2026 – Jul 2026',
    points: [
      'Built and maintained cross-platform mobile apps using Flutter and Dart with responsive, reusable UI components.',
      'Integrated REST APIs for dynamic data and implemented state management, navigation and debugging for production apps.',
      'Worked with native Android (Kotlin) code for Bluetooth-based IoT device communication.',
    ],
  },
  {
    title: 'Flutter Developer Trainee',
    org: 'Infolabz IT Services Pvt. Ltd.',
    period: 'May 2024 – Jul 2024',
    points: ['Learned Flutter and Dart through UI development, REST API integration, JSON parsing and responsive layouts.'],
  },
]

export const education = [
  {
    degree: 'B.E. in Information Technology',
    school: 'Marwadi University, Rajkot (GTU)',
    period: '2022 – 2025',
    score: '7.55 CGPA',
  },
  {
    degree: 'Diploma in Information Technology',
    school: 'Govt. Polytechnic, Rajkot (GTU)',
    period: '2019 – 2022',
    score: '8.06 CGPA',
  },
]

export const achievements = [
  { figure: '02', label: 'apps contributed to on Google Play Store', detail: 'Skorx, Crocco' },
  { figure: '02', label: 'open projects on GitHub', detail: 'github.com/ayush-4044' },
  { figure: '06', label: 'months of internship building production apps', detail: '8dots Technology' },
]

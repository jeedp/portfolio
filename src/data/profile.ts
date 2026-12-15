/**
 * Everything personal on the site lives in this file.
 * Edit the values here and the whole site (and the résumé section) updates.
 */

export const profile = {
  name: 'Jed B. Padro',
  title: 'Computer Engineering Student',
  location: 'Southern Leyte, Philippines',
  email: 'jedpadro@gmail.com',
  github: 'https://github.com/jeedp',
  githubUser: 'jeedp',
  linkedin: 'https://www.linkedin.com/in/jed-padro-ba9563299/',
  // Put your photo at public/profile.jpg and set this to 'profile.jpg'.
  // While it is empty, the site shows a JP monogram in its place.
  photo: 'profile.jpg',
  // The PDF in public/resume.pdf. Rebuild it with `npm run resume`, or replace the file with your own.
  resume: 'resume.pdf',
  availability: 'Open to internships',
}

export const about = {
  paragraphs: [
    "I'm a Computer Engineering student at Southern Leyte State University. I like figuring out how things work, and I learn best by building something with what I've studied.",
    "I've built desktop and web software, and I've worked with microcontrollers and IoT devices.",
    "When I don't know how to do something yet, I read up on it, try it, and keep at it until it works.",
  ],
}

/** Education, as on the résumé. The website shows the degree on the timeline; the PDF shows all of it. */
export const education = {
  degree: 'Bachelor of Science in Computer Engineering',
  school: 'Southern Leyte State University',
  location: 'Southern Leyte, Philippines',
  period: 'Aug 2023 – Present',
  expected: 'Expected May 2027',
  // Official course titles from the BSCpE prospectus (only courses in the curriculum). Used on the résumé only.
  coursework: [
    'Data Structure and Algorithms', 'Object Oriented Programming', 'Software Design', 'Operating Systems',
    'Software Development 1–3', 'Computer Network and Security', 'Microprocessors', 'Embedded Systems (in progress)',
  ],
}

/** Scholarship, shown with the degree on the site and the résumé. */
export const scholarship = {
  name: 'DOST-SEI Undergraduate Scholar',
  law: 'RA 7687',
  period: '2023 – present',
}

/** Senior high school, shown under the degree on the site and the résumé. */
export const seniorHigh = {
  level: 'Senior High School, STEM strand',
  school: 'Saint Joseph College',
  location: 'Maasin City, Southern Leyte',
  period: '2021 – 2023',
  honors: 'Graduated With Honors',
}

export type SkillGroup = { name: string; icon: 'code' | 'globe' | 'database' | 'cpu' | 'wrench'; items: string[] }

export const skills: SkillGroup[] = [
  { name: 'Programming', icon: 'code', items: ['C', 'C++', 'C#', 'Java', 'Python', 'JavaScript', 'PHP'] },
  { name: 'Web development', icon: 'globe', items: ['HTML', 'CSS', 'Laravel', 'Node.js', 'Express'] },
  { name: 'Databases', icon: 'database', items: ['MySQL', 'SQL Server', 'SQLite', 'Firebase'] },
  { name: 'Embedded systems', icon: 'cpu', items: ['Arduino', 'ESP32', 'Raspberry Pi', 'FreeRTOS'] },
  { name: 'Development tools', icon: 'wrench', items: ['Git', 'GitHub', 'VS Code', 'Visual Studio', 'Arduino IDE', 'Laragon', 'Claude', 'ChatGPT'] },
]

export type Project = {
  id: string
  title: string
  // Short name for the project tabs and the hero tiles.
  short: string
  kind: string
  category: 'Desktop' | 'IoT' | 'Web' | 'Data'
  status?: string
  year: string
  summary: string
  problem: string
  // What *you* did. On team projects, name your part.
  contributions: string[]
  features: string[]
  // Only real challenges you solved. Leave out if there's nothing true to say.
  challenges?: { challenge: string; solution: string }[]
  result?: { value: string; label: string }
  tech: string[]
  repo?: string
  availability: string
  // Real screenshots of the running system, in public/projects/. 'wide' for desktop/web views, 'phone' for tall app windows.
  shots: { src: string; alt: string }[]
  shotLayout: 'wide' | 'phone'
  // Optional muted screen recording of the real system (public/projects/*.mp4), shown in place of a screenshot.
  video?: string
  // Small label on the visual when it isn't a screenshot (e.g. a chart drawn from the project's data).
  shotLabel?: string
  // Credit shown on the visual when its data requires it (e.g. OpenStreetMap).
  shotCredit?: string
}

/** Shown in this order on the page. */
export const projects: Project[] = [
  {
    id: 'wayfinding',
    short: 'Campus Wayfinding',
    title: 'SLSU Campus Wayfinding System',
    kind: 'Undergraduate thesis',
    category: 'Web',
    year: '2026',
    summary: 'An offline touchscreen kiosk that helps students, visitors and staff find buildings, offices and facilities on the SLSU main campus, with a 2D vector map, floor plans and walking directions.',
    problem: 'First-time students and visitors struggle to find buildings, offices and facilities on the main campus.',
    contributions: ['Optimized the map to run smoothly on a Raspberry Pi 4', 'Built the QR hand-off that continues a route on a visitor’s phone with live GPS', 'Wrote the setup script and guide that turn a blank SD card into a working kiosk'],
    features: ['Runs fully offline from a Raspberry Pi, so it keeps working when the campus network drops', '2D vector campus map with floor plans and walking directions', 'Routes continue on a visitor’s phone through a QR code'],
    challenges: [
      { challenge: 'Floor drawings were 14 MB each, too heavy for a Raspberry Pi 4.', solution: 'Optimized them to 1.5–3 MB per floor so the map pans smoothly.' },
      { challenge: 'Browsers only allow live GPS over HTTPS.', solution: 'The kiosk serves the phone page over a trusted certificate.' },
    ],
    result: { value: '14 → 3 MB', label: 'per floor drawing, so the map runs smoothly on a Raspberry Pi 4' },
    tech: ['JavaScript', 'Node.js', 'Express', 'SQLite', 'Raspberry Pi'],
    repo: 'https://github.com/cymrcsm/slsu-map-navigation',
    availability: 'Thesis with a team of two. We are planning the kiosk’s permanent installation on campus. The code is in a team repository on GitHub.',
    shots: [{ src: 'projects/wayfinding-kiosk.webp', alt: 'The SLSU campus kiosk: search and quick-find on the left, the campus vector map with floor switcher in the center, and the building directory on the right' }],
    shotLayout: 'wide',
    video: 'projects/wayfinding-demo.mp4',
  },
  {
    id: 'jeepney',
    short: 'Flood Rerouting',
    title: 'Flood-Aware Jeepney Rerouting',
    kind: 'Data science challenge',
    category: 'Data',
    year: '2024',
    summary: 'A data science entry that predicts flood-prone areas in Metro Manila and reroutes jeepney routes around them, built from NASA, NOAH and ECMWF data.',
    problem: 'Floods in Metro Manila cut jeepney routes, leaving commuters with no working route.',
    // From Jed's own commits in the team repository.
    contributions: [
      'Built the flood prediction model: a Random Forest on UMAP-reduced spatial features, checked with 10-fold cross-validation',
      'Wrote the kriging notebook that estimates rainfall between measurement points',
      'Optimized and parallelized the Monte Carlo simulation and graph search used for rerouting',
      'Wrote the scripts that download and convert NASA precipitation data',
    ],
    features: [
      'Flood prediction from AEGIS, NOAH, NASA GPM and ECMWF data',
      'Jeepney routes modeled as a graph of the Metro Manila road network',
      'Alternative routes found by shortest path when part of the network is predicted to flood',
    ],
    result: { value: 'Top 10', label: 'in the 2024 Philippine Junior Data Science Challenge (UP Data Science Society)' },
    tech: ['Python', 'Jupyter', 'scikit-learn', 'pandas', 'NetworkX'],
    repo: 'https://github.com/Nick-Miras/JeepneyRerouting',
    availability: 'Built with Team Bangan for PJDSC 2024, where it placed in the Top 10. The code is in a team repository on GitHub.',
    shotLabel: 'From the project’s road data',
    shotCredit: '© OpenStreetMap contributors',
    shots: [{ src: 'projects/jeepney-network.webp', alt: 'The project’s Metro Manila road graph (around Pasay and Makati) drawn from its GraphML file, with major roads highlighted' }],
    shotLayout: 'wide',
  },
  {
    id: 'parking',
    short: 'Parking Gate',
    title: 'Smart Parking Gate System',
    kind: 'IoT system',
    category: 'IoT',
    year: '2026',
    summary: 'An IoT parking system that checks RFID cards at the gate, counts free spaces as cars enter and leave, and shows everything on a live web dashboard.',
    problem: 'A manual gate can’t tell drivers how many spaces are free, or check who is allowed in.',
    contributions: ['Wrote the ESP32 firmware, from pin mapping to the FreeRTOS tasks', 'Built the web dashboard, including Bluetooth LE manual control', 'Wrote unit tests for the gate and RFID logic and set up the PlatformIO build'],
    features: ['RFID-based vehicle authorization with servo gates at the entry and exit', 'A live free-space count that updates as cars enter and leave; ultrasonic sensors close each gate once a car has passed', 'Web dashboard with live spaces, gate state and the last 20 events'],
    challenges: [
      { challenge: 'A slow Firebase connection could stall the gate.', solution: 'Gate control and network updates run as separate FreeRTOS tasks on separate ESP32 cores.' },
      { challenge: 'Operators need control even when the internet is down.', solution: 'Manual open and close from the browser, sent straight to the ESP32 over Bluetooth LE.' },
    ],
    tech: ['C++', 'ESP32', 'FreeRTOS', 'Firebase', 'JavaScript', 'PlatformIO'],
    repo: 'https://github.com/jeedp/Smart-Parking-Gate-System',
    availability: 'Team project. I wrote the firmware and the dashboard, and my teammates built the hardware. Source on GitHub.',
    shots: [{ src: 'projects/parking-dashboard.webp', alt: 'Smart Parking Gate web dashboard showing 5 of 6 spaces free, entries and exits today, gate status, a 24-hour vehicle chart, Bluetooth controls and the access log' }],
    shotLayout: 'wide',
  },
  {
    id: 'trainsmart',
    short: 'TrainSMART',
    title: 'TrainSMART',
    kind: 'Desktop application',
    category: 'Desktop',
    year: '2025',
    summary: 'A desktop workout manager that helps users organize routines, track exercises and sets, and follow their fitness measurements over time.',
    problem: 'Routines, workout logs and body measurements are hard to follow when they live in separate notes.',
    contributions: ['Built the whole application solo', 'Designed the relational data model in T-SQL', 'Implemented user accounts with input validation'],
    features: ['Workout templates, with custom and prebuilt routines', 'Exercise and set management, with workout tracking and history', 'Body measurement tracking'],
    tech: ['C#', 'Windows Forms', '.NET Framework', 'SQL Server'],
    repo: 'https://github.com/jeedp/TrainSMARTApp',
    availability: 'Solo project for Windows. Source on GitHub.',
    shots: [
      { src: 'projects/trainsmart-login.webp', alt: 'TrainSMART welcome screen with Register and Log in buttons' },
      { src: 'projects/trainsmart-workout.webp', alt: 'TrainSMART Workout tab: start an empty workout, your templates and sample templates' },
      { src: 'projects/trainsmart-exercises.webp', alt: 'TrainSMART exercise library listing 122 exercises by muscle group' },
    ],
    shotLayout: 'phone',
    video: 'projects/trainsmart-demo.mp4',
  },
]

export type TimelineItem = {
  period: string
  title: string
  org: string
  type: 'education' | 'work' | 'academic' | 'training'
  description?: string
  tech?: string[]
  placeholder?: boolean
}

export const timeline: TimelineItem[] = [
  {
    period: 'Aug – Dec 2026',
    title: 'Thesis: SLSU Campus Wayfinding System',
    org: 'Southern Leyte State University',
    type: 'academic',
    description: 'Built an offline campus navigation kiosk on a Raspberry Pi with a two-person team.',
    tech: ['Node.js', 'SQLite', 'Raspberry Pi'],
  },
  {
    period: 'Jul – Sep 2026',
    title: 'Web Developer Intern, Project LODI',
    org: 'DOST Central Office, Planning and Evaluation Service, Information Technology Division',
    type: 'work',
    // Kept general on purpose: the internship is covered by a non-disclosure agreement.
    description:
      'Interned under DOST’s League of Developers Initiative. Fixed and documented bugs in an internal web application, tracing each issue through the front end, back end and database.',
  },
  {
    period: 'Aug 2023 – May 2027',
    title: 'BS Computer Engineering',
    org: 'Southern Leyte State University (SLSU), Philippines',
    type: 'education',
  },
]

export type Certificate = {
  title: string
  issuer: string
  date: string
  category: 'Certification' | 'Online course' | 'Seminar or workshop' | 'Achievement'
  // Put the PDF in public/certificates/ and set e.g. 'certificates/cybersecurity.pdf' to make the card open it.
  file?: string
  // A thumbnail of the certificate (public/certificates/<name>.jpg). Rebuild them from the PDFs with `npm run thumbs`.
  image?: string
  // Public verification page (e.g. Coursera); preferred over the PDF when present.
  url?: string
  placeholder?: boolean
}

export const certificates: Certificate[] = [
  { title: 'Top 10, 2024 Philippine Junior Data Science Challenge', issuer: 'UP Data Science Society, Team Bangan', date: 'Nov 2024', category: 'Achievement', file: 'certificates/pjdsc-2024-top-10.jpg' },
  // A Coursera Professional Certificate by Google: 8 courses (AI Fundamentals through AI for App Deployment).
  { title: 'Google AI Professional Certificate', issuer: 'Google, via Coursera (8 courses)', date: 'Dec 2026', category: 'Online course', file: 'certificates/google-ai-professional-certificate.pdf', url: 'https://coursera.org/verify/professional-cert/D0QQATYBK2TM' },
  // A Coursera specialization by Pearson that prepares for the CompTIA CySA+ exam. NOT the CompTIA certification itself.
  { title: 'CompTIA Cybersecurity Analyst (CySA+) CS0-003 Specialization', issuer: 'Pearson, via Coursera (5 courses)', date: 'Nov 2026', category: 'Online course', file: 'certificates/comptia-cysa-specialization.pdf', url: 'https://coursera.org/verify/specialization/WFXZ3J49HRBP' },
  { title: 'Getting Started with Git and GitHub', issuer: 'IBM, via Coursera', date: 'Dec 2026', category: 'Online course', file: 'certificates/ibm-getting-started-with-git-and-github.pdf', url: 'https://coursera.org/verify/VSCLK405JBQZ' },
  { title: 'Introduction to Cybersecurity', issuer: 'Cisco Networking Academy · DICT-ITU DTC Initiative', date: 'May 2026', category: 'Online course', file: 'certificates/introduction-to-cybersecurity.pdf', image: 'certificates/introduction-to-cybersecurity.jpg' },
  { title: 'Hardware and Upgrade Support', issuer: 'Cisco Networking Academy · DICT-ITU DTC Initiative', date: 'Oct 2026', category: 'Online course', file: 'certificates/hardware-and-upgrade-support.pdf', image: 'certificates/hardware-and-upgrade-support.jpg' },
  { title: 'Prompt Like an Engineer', issuer: 'Cisco Networking Academy · DICT-ITU DTC Initiative', date: 'Oct 2026', category: 'Online course', file: 'certificates/prompt-like-an-engineer.pdf', image: 'certificates/prompt-like-an-engineer.jpg' },
  { title: 'Engaging Stakeholders for Success', issuer: 'Cisco Networking Academy · DICT-ITU DTC Initiative', date: 'Oct 2026', category: 'Online course', file: 'certificates/engaging-stakeholders-for-success.pdf', image: 'certificates/engaging-stakeholders-for-success.jpg' },
  { title: 'Digital Awareness', issuer: 'Cisco Networking Academy · DICT-ITU DTC Initiative', date: 'Oct 2026', category: 'Online course', file: 'certificates/digital-awareness.pdf', image: 'certificates/digital-awareness.jpg' },
]

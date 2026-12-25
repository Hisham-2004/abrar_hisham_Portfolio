// Everything the portfolio says lives in this file.
// Edit the text here, save and push. You don't need to touch the other files.

export const contact = [
  { icon: "mail", label: "Email", text: "abrarhisham2004@gmail.com", url: "mailto:abrarhisham2004@gmail.com" },
  { icon: "phone", label: "Phone", text: "+880 1944-886799", url: "tel:+8801944886799" },
  { icon: "linkedin", label: "LinkedIn", text: "Abrar Hisham", url: "https://www.linkedin.com/in/abrar-hisham-410253409/" },
  { icon: "github", label: "GitHub", text: "Hisham-2004", url: "https://github.com/Hisham-2004" },
  { icon: "facebook", label: "Facebook", text: "Abrar Hisham", url: "https://www.facebook.com/share/16ZkWW92kR1/" },
  { icon: "instagram", label: "Instagram", text: "abrar_hisham_04", url: "https://www.instagram.com/abrar_hisham_04" }
];

export const categories = ["Web applications", "Games", "Software", "Academic projects"];

// `featured: true` gives a project a large card. `stats` are the three big numbers on it. Images go in public/images/.
export const projects = [
  {
    id: "samadia",
    title: "Samadia School Management",
    featured: true,
    tone: "#1fa37a",
    in: ["Web applications"],
    summary: "A school portal and public website for Samadia Darul Ulum Secondary School in Barisal, in English and Bangla.",
    purpose: "The school kept every record by hand in register books. This brings admissions, exams, results and school news into one system that staff run themselves.",
    features: [
      "Admissions, student profiles and class promotion",
      "Marks entry, GPA calculation and report cards",
      "Admit cards, seat plans and ID cards as PDFs",
      "Separate access for admins, office staff and teachers",
      "News, notices, results and events that staff publish themselves"
    ],
    highlights: [
      "Every page switches between English and Bangla",
      "Bangla text prints correctly in PDFs, including joined letters",
      "Student data is kept out of the code repository, with an automatic check",
      "Deployed on a self-managed server, installable on phones, with teacher training included"
    ],
    tech: ["Python", "Django", "SQL", "HTML", "CSS"],
    status: "Live",
    stats: [["350", "students"], ["50", "staff accounts"], ["2", "languages: English and Bangla"]],
    live: { text: "Visit live site", url: "https://hgg3ueakp1nsysot89ojpj4x.139.99.101.222.sslip.io/" },
    note: "Moving to sdu.edu.bd soon. The source code is private.",
    images: [
      { src: "samadia.webp", w: 1200, h: 533, alt: "Live homepage of the Samadia Darul Ulum Secondary School website" },
      { src: "samadia-bangla.webp", w: 1200, h: 533, alt: "The same homepage in Bangla" }
    ]
  },
  {
    id: "life-os",
    title: "LIFE OS",
    featured: true,
    tone: "#22d3ee",
    in: ["Web applications", "Software"],
    summary: "A personal life operating system with Raichu, an AI assistant that plans my day and acts on my real data, in English and Bangla.",
    purpose: "One place for tasks, classes, projects, goals, habits and notes, so I can open it every morning and know what matters today.",
    features: [
      "Tasks, calendar, study center, projects, goals, habits, notes and journal",
      "Raichu chat that creates and organizes tasks, study plans and reminders",
      "Agent Mode: give a big goal, approve the plan, and it tracks progress daily",
      "Android app and installable web app that share the same data"
    ],
    highlights: [
      "Deletions, emails and calendar changes wait for my approval",
      "Every Raichu action is logged and can be undone with one click",
      "Calendar spots clashes and suggests free time slots",
      "Tested end to end in the browser, with automatic Android builds on GitHub"
    ],
    tech: ["Python", "Django", "React", "TypeScript", "Tailwind CSS", "Capacitor", "Claude or Gemini API", "SQL"],
    status: "In daily use",
    stats: [["Daily", "used every day"], ["8", "connected modules"], ["2", "apps: Android and web"]],
    source: "https://github.com/Hisham-2004/life-os",
    images: [
      { src: "life-os.webp", w: 1200, h: 675, alt: "LIFE OS home screen with today's schedule, upcoming deadlines, habits and a Raichu prompt" },
      { src: "life-os-study.webp", w: 1200, h: 675, alt: "Study Center with subjects, weekly study time and assignments" },
      { src: "life-os-insights.webp", w: 1200, h: 675, alt: "Analytics with daily productivity score and study time charts" },
      { src: "life-os-mobile.webp", w: 1200, h: 675, alt: "LIFE OS on a phone: home screen and task list" }
    ]
  },
  {
    id: "resource-loop",
    title: "Resource Loop",
    featured: true,
    tone: "#00c99a",
    in: ["Web applications", "Academic projects"],
    summary: "A resource-sharing website for UAP students to share and borrow books, notes and lab equipment.",
    purpose: "Students often need a book or a component for one course only. Resource Loop is designed to pass those things on to the next student.",
    features: [
      "Sign-up limited to UAP university email addresses",
      "Email one-time codes for sign-up and password reset",
      "A resource library laid out by category, course and availability",
      "A simple flow: search, request, accept, borrow, return"
    ],
    highlights: [
      "Student accounts, sign-in and one-time codes run on Django",
      "The library pages currently show sample listings"
    ],
    tech: ["Python", "Django", "SQLite", "HTML", "CSS"],
    status: "Academic project",
    stats: [["UAP", "verified student emails"], ["3", "kinds of resources"], ["OTP", "sign-up and reset"]],
    source: "https://github.com/rozariorussell888-sudo/FINAL_PROJECT",
    images: [
      { src: "resource-loop.webp", w: 1200, h: 525, alt: "Resource Loop library page with search and filters for category, course and availability" },
      { src: "resource-loop-login.webp", w: 1160, h: 652, alt: "Student portal login screen" }
    ]
  },
  {
    id: "dhaka-city",
    title: "Dhaka City",
    featured: true,
    tone: "#e11d5c",
    in: ["Games"],
    summary: "A 3D open-world game set in a fictional city inspired by Dhaka, for phone and PC browsers.",
    purpose: "You play as Hisham, who comes home to find that someone is stealing the river.",
    features: [
      "12 story missions, side jobs, challenges and races",
      "Cars, rickshaws, boats, planes and a helicopter",
      "Touch and keyboard controls",
      "English and Bangla text"
    ],
    highlights: [
      "Runs in the browser with nothing to install",
      "Music is original and generated in the browser",
      "Graphics quality adjusts to the player’s device"
    ],
    tech: ["JavaScript", "Three.js", "HTML", "CSS"],
    status: "Playable now",
    stats: [["3D", "open world"], ["12", "story missions"], ["5", "kinds of vehicles"]],
    live: { text: "Play Dhaka City", url: "https://hisham-2004.github.io/Dhaka-City/" },
    source: "https://github.com/Hisham-2004/Dhaka-City",
    images: [
      { src: "dhaka-city.webp", w: 1200, h: 675, alt: "The player outside Kashem Garage in Old Dhaka" },
      { src: "dhaka-city-map.webp", w: 960, h: 540, alt: "City map with missions, shops and travel points" },
      { src: "dhaka-city-title.webp", w: 960, h: 540, alt: "Dhaka City title screen" }
    ]
  },
  {
    id: "fins-and-fangs",
    title: "Fins & Fangs",
    featured: true,
    tone: "#a13bd1",
    in: ["Games"],
    summary: "A side-scrolling beat ’em up with five Dino Rangers, for one or two players.",
    purpose: "An arcade-style brawler that works the same on a PC, a laptop and a phone.",
    features: [
      "6 stages, each ending in a boss fight",
      "Five fighters, each with a dinosaur power",
      "Evolution Mode with its own look and attacks",
      "Drivable cars and motorcycles"
    ],
    highlights: [
      "Two players can fight side by side and combine powers",
      "Drawn in code on an HTML canvas",
      "Goes fullscreen and landscape on supported phones"
    ],
    tech: ["JavaScript", "HTML", "CSS"],
    status: "Playable now",
    stats: [["6", "stages with bosses"], ["5", "fighters"], ["2", "players together"]],
    live: { text: "Play Fins & Fangs", url: "https://hisham-2004.github.io/Cadilucs_and_Abrar/" },
    source: "https://github.com/Hisham-2004/Cadilucs_and_Abrar",
    images: [
      { src: "fins-and-fangs.webp", w: 1200, h: 675, alt: "Hisham on the Sunset Highway stage" },
      { src: "fins-and-fangs-fighters.webp", w: 1200, h: 675, alt: "Fighter selection with five Dino Rangers" },
      { src: "fins-and-fangs-title.webp", w: 1200, h: 675, alt: "Fins and Fangs title screen" }
    ]
  },
  {
    id: "little-universe",
    title: "Little Universe",
    tone: "#f59e0b",
    in: ["Web applications"],
    summary: "A multi-vendor online marketplace for Bangladesh, where many sellers run their own shops in one store.",
    purpose: "A larger e-commerce project, now in planning.",
    features: ["Many sellers, each with their own shop", "One store for shoppers across Bangladesh"],
    tech: [],
    status: "In planning",
    images: [{ src: "art-market.svg", w: 800, h: 450, alt: "", art: true }]
  },
  {
    id: "businessassi",
    title: "BusinessAssi",
    tone: "#3d7bff",
    in: ["Software"],
    summary: "A WordPress plugin for building WooCommerce sales funnels, with its own licence system.",
    purpose: "It is planned as a subscription product for online shops.",
    features: ["Sales funnel builder for WooCommerce", "Licence keys tied to each customer’s website", "Plugin updates delivered to the WordPress dashboard"],
    tech: ["WordPress", "WooCommerce", "Supabase"],
    status: "In development",
    images: [{ src: "art-funnel.svg", w: 800, h: 450, alt: "", art: true }]
  },
  {
    id: "iftar-mahfil",
    title: "Grand Iftar Mahfil",
    tone: "#ff9d4d",
    in: ["Web applications"],
    summary: "An event website for the UAP CSE Department, with registration and QR invitations.",
    purpose: "It is designed to handle registration for the department’s iftar, mostly from phones.",
    features: ["Registration for every guest", "A dashboard with totals and semester filters", "An invitation poster with a personal QR token"],
    tech: ["React", "Vite", "Tailwind CSS"],
    status: "In development",
    images: [{ src: "art-iftar.svg", w: 800, h: 450, alt: "", art: true }]
  },
  {
    id: "course-management",
    title: "Course Management System",
    tone: "#8b5cff",
    in: ["Software", "Academic projects"],
    summary: "A console program for creating courses, enrolling students and tracking attendance.",
    purpose: "An object-oriented programming project with separate menus for admins and students.",
    features: ["Admin and student roles", "Course creation and search", "Enrolment, attendance and course completion records", "Custom exceptions for invalid users and courses"],
    tech: ["Java", "Object-oriented programming"],
    status: "Academic project",
    source: "https://github.com/24101068-hue/CourseManagementSystem",
    images: [{ src: "art-terminal.svg", w: 800, h: 450, alt: "", art: true }]
  },
  {
    id: "birthday-website",
    title: "Interactive birthday website",
    tone: "#ff6fb5",
    in: ["Web applications"],
    summary: "A personal celebration site with a memory book, locked letters and a gift reveal.",
    purpose: "Made as a birthday surprise.",
    features: ["Photo memory book", "Locked letters to open", "Gift reveal, music and an animated starfield"],
    tech: ["HTML", "CSS", "JavaScript"],
    status: "Finished",
    source: "https://github.com/Hisham-2004/himelB",
    images: [{ src: "art-gift.svg", w: 800, h: 450, alt: "", art: true }]
  }
];

// Newest first.
export const timeline = [
  { icon: "cap", when: "Now, graduating 2028", what: "BSc in Computer Science and Engineering", where: "University of Asia Pacific, Dhaka", detail: "Current CGPA 3.73" },
  { icon: "award", when: "Spring 2025", what: "Dean’s Award for Academic Excellence", where: "University of Asia Pacific" },
  { icon: "award", when: "Fall 2024", what: "Dean’s Award for Academic Excellence", where: "University of Asia Pacific" },
  { icon: "case", when: "March 2020 to June 2023", what: "IT Officer", where: "Lazz Pharma, Keraniganj", detail: "IT support in a professional workplace" },
  { icon: "award", when: "2019", what: "First runner-up", where: "National Science Fair" }
];

// Pressing a skill shows which projects above use it.
export const skills = [
  { icon: "code", title: "Programming languages", items: ["C", "C++", "Java", "Python", "JavaScript", "TypeScript", "SQL"] },
  { icon: "globe", title: "Web development", items: ["HTML", "CSS", "Django", "React", "Vite", "Tailwind CSS"] },
  { icon: "box", title: "Software development", items: ["WordPress", "WooCommerce", "JavaFX", "Capacitor"] },
  { icon: "game", title: "Graphics and games", items: ["Three.js", "GSAP"] },
  { icon: "tool", title: "Tools", items: ["Git", "GitHub", "Supabase", "SQLite", "Claude API"] },
  { icon: "chip", title: "Computer science", items: ["Object-oriented programming", "Databases", "Authentication", "Cyber security basics", "AI agents and tool calling"] }
];

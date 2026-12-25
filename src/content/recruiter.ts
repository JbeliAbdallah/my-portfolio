// CV facts that have no table in the admin dashboard. Edit them here.

export const availability = "Looking for a full-stack developer role";

// Matched to the company name of an experience entry, ignoring case.
export const companies: Record<
  string,
  { logo: string; links?: { href: string; label: string }[] }
> = {
  "elite robotique": {
    logo: "/logos/elite-robotique.webp",
    links: [
      { href: "#robots", label: "See the robots I built" },
      { href: "#teaching-topics", label: "See everything I teach" },
    ],
  },
  "run-it": { logo: "/logos/run-it.webp" },
  "rinc-technologie": { logo: "/logos/rinc-technologies.webp" },
};

export const teaching = {
  title: "I also teach programming and robotics",
  intro:
    "I have been an instructor at Elite Robotique since September 2025. I prepare every lesson, exercise and project myself.",
  points: [
    {
      title: "Groups of about 10",
      text: "I teach and supervise several groups of school students.",
    },
    {
      title: "Robots they build themselves",
      text: "Students design, assemble and program their own projects, and some take them to competitions.",
    },
    {
      title: "Courses for older students",
      text: "I have run two Python courses and one introduction to web development.",
    },
  ],
  topics: [
    {
      title: "Programming",
      items: [
        "Algorithms",
        "Python",
        "Scratch",
        "Introduction to web development",
      ],
    },
    {
      title: "Robotics",
      items: [
        "Arduino",
        "Micro:bit",
        "ESP32",
        "Sensors",
        "Electronics",
        "3D printing",
        "Robot design",
        "Robot assembly",
        "Robot programming",
        "Competition projects",
      ],
    },
  ],
};

export const competition = {
  title: "9 podium places at MRC Tunisia 2026",
  intro:
    "I built seven robots for Elite Robotique's teams at the Minoan Robotsports Competition in Hammamet on 20 December 2026. It is the qualifier for the world finals in Greece.",
  robots: [
    {
      title: "3 senior soccer robots",
      text: "3D-designed parts, an ESP32 board and L298N motor drivers, controlled with the Elite Robotique app over Bluetooth.",
    },
    {
      title: "2 soccer robots",
      text: "Built with LEGO Mindstorms EV3 and driven with a PS4 controller.",
    },
    {
      title: "2 sumo robots",
      text: "Built with LEGO Mindstorms EV3. They fight on their own, using sensors to find the other robot.",
    },
  ],
  results: [
    {
      place: "First place",
      categories: [
        "Marathon Senior",
        "Marathon Junior",
        "Obstacle Race Junior",
      ],
    },
    {
      place: "Second place",
      categories: ["Obstacle Race Senior", "Marathon Junior"],
    },
    {
      place: "Third place",
      categories: [
        "Obstacle Race Senior",
        "Sumo Junior",
        "Sumo Senior",
        "Football Junior",
      ],
    },
  ],
};

export const languages = [
  { name: "Arabic", level: "Native" },
  { name: "French", level: "Intermediate" },
  { name: "English", level: "Intermediate" },
  { name: "German", level: "Intermediate" },
];

export const events = [
  { title: "MRC Tunisia robotics competition, Hammamet", date: "Dec 2026" },
  { title: "AI Hackathon, Nefzawa City Innovation Camp", date: "2024" },
  {
    title: "First and second Media Camp, Al Khatt Association",
    date: "Dec 2023 and Aug 2024",
  },
  { title: "Regional Web Radio Forum", date: "Dec 2022" },
  { title: "Innovation Camp, Injaz Tunisia", date: "Oct 2022" },
];

export const activities = [
  { title: "Member", place: "Junior Chamber International (JCI), Ksour Essef" },
  { title: "Radio columnist", place: "Ksour Essef youth centre" },
];

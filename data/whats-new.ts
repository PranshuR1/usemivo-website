export const mivoVersion = "3.2";

export const whatsNew = [
  {
    id: "planner",
    title: "Find a slot for your next assignment",
    tag: "Smart Study Planner",
    body: "Have a chemistry quiz on Friday? Pick a deadline, a time of day and how long you want to study. Mivo looks for openings in the next seven days.",
    points: [
      "Open Home → Tools → Smart Study Planner",
      "Connect calendars if you want Mivo to work around your classes",
      "Set reminders and choose distracting apps to pause with Screen Time",
    ],
    href: "/features#study-on-iphone",
    cta: "Explore study tools",
  },
  {
    id: "garden",
    title: "Grow a plant each day you study",
    tag: "Study Garden",
    body: "Watch a week of study take shape in Home → Tools → Study Garden. Each day starts with a seed and sprouts as soon as you study.",
    points: [
      "See a bud at 10 minutes and a flower at 30",
      "Count focused time from a linked computer, too",
      "Browse previous weeks with the arrows",
    ],
    href: "/#study",
    cta: "Study across devices",
  },
  {
    id: "live-activities",
    title: "Check your progress at a glance",
    tag: "Live Activities",
    body: "On supported iPhones, see your goal countdown and earned scroll time. Your task name stays off the Lock Screen.",
    points: [
      "Keep Mivo open and your phone unlocked while recording",
      "If locking interrupts study, tap the Live Activity to return and save your progress",
    ],
    href: "/support",
    cta: "Get study help",
  },
  {
    id: "plus",
    title: "Keep earning time for breaks",
    tag: "Mivo Plus",
    body: "Earn scroll time from verified study for your first seven days. With Plus you can keep earning after that. Session history and streaks stay free.",
    points: [
      "Try weekly experiments, Mivo Still and Replay mode with Plus",
      "Choose a monthly, yearly or lifetime plan in the iPhone app",
    ],
    href: "/pricing",
    cta: "Compare plans",
  },
] as const;

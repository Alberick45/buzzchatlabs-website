/*
  EDIT THIS FILE to update the site. No other file needs to change.
  To add something, copy one { ... } block, paste it under the others and change the words.
  Keep the commas between blocks.
*/
export default {
  telegram: "https://t.me/+Uib0xAXVjV03N2Q8",

  // Address of the Telegram bot on Render, e.g. "https://your-service.onrender.com".
  // Daily tips appear on the site once this is filled in.
  tipsApi: "https://buzzchatlabsassistant.onrender.com",

  nextBuildWeekend: {
    label: "29 to 31 January 2027",
    start: "2027-01-29T00:00:00Z",   // countdown target (Ghana time = UTC)
    end: "2027-01-31T16:00:00Z"      // submissions close, Sunday 4:00 PM
  },

  // status: "live" shows in the home page highlights
  projects: [
    { name: "JingleBox", by: "Team Speechless", event: "Christmas Build Weekend", icon: "🎉", status: "live",
      description: "One link, one room. Friends join on their phones and play Christmas party games together.",
      tags: ["Web app", "Multiplayer"],
      try: "https://jinglebox.vercel.app", shot: "/shots/jinglebox.png", video: "https://youtu.be/N4zh4xega0A", code: "https://github.com/speechless-ed/JingleBox" },
    { name: "Santa's Ride", by: "BuzzChat Labs", event: "Christmas Build Weekend", icon: "🛺", status: "live",
      description: "Deliver gifts across a Ghana-style town on an aboboyaa before time runs out.",
      tags: ["3D game"], try: "https://santas-ride.vercel.app/", shot: "/shots/santas-ride.png" },
    { name: "Christmas Wish Bridge", by: "Team 5", event: "Christmas Build-Off winner", icon: "🌉", status: "live",
      description: "Connects people with Christmas wishes to donors and volunteers, with a Memory Tree for sharing moments.",
      tags: ["Web app", "Community"] },   // add  try: "https://..."  when you have the link
    { name: "Christmas Hot Potato", by: "The Squad", event: "Christmas Build-Off", icon: "🎁",
      description: "A screen-free party game: pass the gift box before the hidden timer sets off the siren.",
      tags: ["Hardware", "Party game"] },
    { name: "Bugdelve", by: "Show & Tell", event: "Community build", icon: "🐞",
      description: "A multiplayer dungeon where you solve bugs to clear floors.",
      tags: ["Game"] },
    { name: "The Programmers Arcade", by: "Game Jam Nights", event: "Ongoing", icon: "🕹️",
      description: "A shared home for community ideas and games.",
      tags: ["Telegram"] }
  ],

  starters: [
    { level: "Easy", name: "Countdown page", tools: "HTML, CSS, JavaScript", done: "It is online and shows the days left." },
    { level: "Easy", name: "Gift budget tracker", tools: "Web", done: "It saves your list and totals it." },
    { level: "Easy", name: "Secret Santa picker", tools: "Python or web", done: "Nobody gets themselves." },
    { level: "Medium", name: "Wish board", tools: "Firebase or Supabase", done: "People post wishes and others mark them granted." },
    { level: "Medium", name: "Telegram bot", tools: "Node.js or Python", done: "It answers three commands." },
    { level: "Medium", name: "Catch the Gifts game", tools: "JavaScript or Godot", done: "It has a score and a timer." },
    { level: "Stretch", name: "Route planner", tools: "Web and a map", done: "It orders a list of stops and shows them." },
    { level: "Stretch", name: "Web-controlled lights", tools: "ESP32", done: "A web page changes the LED pattern." }
  ],

  // type: "Link" or "Video". For a YouTube video you want to play on the page, add youtube: "VIDEO_ID"
  resources: [
    { type: "Video", field: "Projects", title: "JingleBox demo", youtube: "N4zh4xega0A", url: "https://youtu.be/N4zh4xega0A", description: "See a Build Weekend entry in action." },
    { type: "Video", field: "Programming", title: "CS50 on YouTube", url: "https://www.youtube.com/@cs50", description: "Harvard's lectures on computer science, clear enough for a first timer." },
    { type: "Video", field: "Programming", title: "freeCodeCamp on YouTube", url: "https://www.youtube.com/@freecodecamp", description: "Long, free courses on almost any programming topic." },
    { type: "Link", field: "Programming", title: "CS50x", url: "https://cs50.harvard.edu/x/", description: "A free starting course in computer science." },
    { type: "Link", field: "Web", title: "MDN: Learn web development", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development", description: "Reliable guides to HTML, CSS and JavaScript." },
    { type: "Link", field: "Web", title: "freeCodeCamp", url: "https://www.freecodecamp.org/", description: "Practise coding in your browser, step by step." },
    { type: "Link", field: "Web", title: "GitHub Pages", url: "https://pages.github.com/", description: "Put your first website online for free." },
    { type: "Link", field: "Games", title: "Scratch", url: "https://scratch.mit.edu/", description: "Make games by snapping blocks together." },
    { type: "Link", field: "Mobile", title: "MIT App Inventor", url: "https://appinventor.mit.edu/", description: "Build simple Android apps visually." },
    { type: "Link", field: "Hardware", title: "Wokwi", url: "https://wokwi.com/", description: "Simulate Arduino and ESP32 projects without buying parts." },
    { type: "Link", field: "Hardware", title: "Tinkercad", url: "https://www.tinkercad.com/", description: "Design 3D models and test circuits in the browser." },
    { type: "Link", field: "AI", title: "Teachable Machine", url: "https://teachablemachine.withgoogle.com/", description: "Train a small image or sound model in minutes." },
    { type: "Link", field: "AI tools", title: "Claude", url: "https://claude.ai/", description: "Plan, write and debug code by chatting." },
    { type: "Link", field: "AI tools", title: "Kilo Code", url: "https://kilo.ai/", description: "An AI coding agent inside your code editor." },
    { type: "Link", field: "AI tools", title: "Google Antigravity", url: "https://antigravity.google/", description: "Google's agent-based coding tool." },
    { type: "Link", field: "Design", title: "Figma", url: "https://www.figma.com/", description: "Design app screens and posters together." }
  ],

  // Add scores only after the judges confirm them.
  events: [
    { name: "Christmas Build Weekend", date: "25 to 27 December 2026", results: [], note: "Results to be announced." },
    { name: "Christmas Build-Off", date: "19 December 2026", results: [
      { place: "1st", team: "Team 5", project: "Christmas Wish Bridge" },
      { place: "2nd", team: "The Squad", project: "Christmas Hot Potato" }
    ] }
  ]
};

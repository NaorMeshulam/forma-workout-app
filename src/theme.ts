export const C = {
  bg: "#0f1113",
  card: "#1a1d21",
  card2: "#23272c",
  line: "#2c3137",
  text: "#f4f5f6",
  sub: "#8b9299",
  lime: "#d4ff3a",
  coral: "#ff6b4a",
  sky: "#5cc8ff",
};

export type Exercise = { id: string; name: string; muscle: string; sets: { reps: number; kg: number; done: boolean }[] };

export const WORKOUT: { title: string; minutes: number; exercises: Exercise[] } = {
  title: "Upper body strength",
  minutes: 48,
  exercises: [
    { id: "bench", name: "Bench press", muscle: "Chest", sets: [{ reps: 8, kg: 60, done: true }, { reps: 8, kg: 62.5, done: true }, { reps: 6, kg: 65, done: false }, { reps: 6, kg: 65, done: false }] },
    { id: "row", name: "Barbell row", muscle: "Back", sets: [{ reps: 10, kg: 50, done: false }, { reps: 10, kg: 50, done: false }, { reps: 8, kg: 55, done: false }] },
    { id: "ohp", name: "Overhead press", muscle: "Shoulders", sets: [{ reps: 8, kg: 35, done: false }, { reps: 8, kg: 35, done: false }, { reps: 8, kg: 35, done: false }] },
    { id: "pull", name: "Pull-ups", muscle: "Back", sets: [{ reps: 8, kg: 0, done: false }, { reps: 8, kg: 0, done: false }, { reps: 6, kg: 0, done: false }] },
  ],
};

export const WEEK = [
  { d: "M", mins: 52 },
  { d: "T", mins: 0 },
  { d: "W", mins: 45 },
  { d: "T", mins: 30 },
  { d: "F", mins: 61 },
  { d: "S", mins: 0 },
  { d: "S", mins: 38 },
];

export const PRS = [
  { name: "Deadlift", kg: 140, delta: "+5 kg" },
  { name: "Squat", kg: 110, delta: "+7.5 kg" },
  { name: "Bench press", kg: 72.5, delta: "+2.5 kg" },
];

export const HISTORY = [
  { title: "Lower body power", date: "Yesterday", mins: 38, volume: "6,420 kg", color: C.coral },
  { title: "Zone 2 run", date: "Fri", mins: 61, volume: "9.2 km", color: C.sky },
  { title: "Push day", date: "Thu", mins: 30, volume: "4,880 kg", color: C.lime },
  { title: "Full body", date: "Wed", mins: 45, volume: "5,970 kg", color: C.lime },
];

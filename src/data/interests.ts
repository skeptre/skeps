/** Home page "Interests": things outside the CV, one short line each. */
export type Interest = { title: string; line: string; href?: string };

export const INTERESTS: Interest[] = [
  { title: "Photography", line: "Nature photography, light, composition and editing." },
  { title: "Astronomy", line: "Black holes and the night sky. The one at the top of this page comes from it." },
  { title: "AI", line: "Large language models and how to test them properly." },
  { title: "Machine learning", line: "Learning transformers from scratch: nanoGPT, vision transformers and explainable AI." },
  { title: "Cybersecurity", line: "A Kali Linux home lab and learning how attacks work." },
  { title: "Books", line: "Reading Crime and Punishment by Dostoevsky, plus essays on agency and careers." },
  { title: "Calisthenics", line: "Bodyweight training. I built a beginner's guide for it.", href: "https://skepslabs.com/calisthenics" },
  { title: "Greek mythology", line: "The gods, heroes and stories behind a lot of modern ideas." },
  { title: "Rabbit holes", line: "Niche topics of any kind, wherever curiosity takes me." },
  { title: "Tinkering", line: "Running my own Minecraft server, an Obsidian knowledge vault and small tools for myself." },
  { title: "Problem solving", line: "LeetCode practice in Python.", href: "https://leetcode.com/u/skeps/" },
  { title: "Languages", line: "English, Italian, Urdu and Punjabi, and learning French." },
];

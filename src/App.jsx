/**
 * KRATOS PRODUCTION HUB
 * ----------------------------------------------------------------------------
 * Single-file React application for managing long-form YouTube movie recap
 * production. Drop this file into a Vite (or CRA) React project as `App.jsx`.
 *
 * SETUP
 *   npm install framer-motion lucide-react
 *   npm install -D tailwindcss@3 postcss autoprefixer
 *   npx tailwindcss init -p
 *   // tailwind.config.js -> content: ["./index.html", "./src/**\/*.{js,jsx}"]
 *   // src/index.css -> @tailwind base; @tailwind components; @tailwind utilities;
 *
 * All data lives in the MOVIES array below. Duplicate an object and edit the
 * fields to add a new title — no external JSON loader required.
 * ----------------------------------------------------------------------------
 */

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  LayoutGrid,
  Scissors,
  FolderOpen,
  Search,
  X,
  ExternalLink,
  Clock,
  Volume2,
  Zap,
  Gauge,
  Image as ImageIcon,
  Type,
  Plus,
  Copy,
  Check,
  Circle,
  CheckCircle2,
  Loader2,
  Film,
  ChevronLeft,
  MapPin,
} from "lucide-react";

/* ============================================================================
   DESIGN TOKENS
   ============================================================================ */

const COLORS = {
  void: "#050507",
  surface: "#0D0D14",
  surfaceRaised: "#12121C",
  border: "rgba(255,255,255,0.07)",
  borderStrong: "rgba(255,255,255,0.14)",
  textPrimary: "#EDEDF3",
  textMuted: "#75758C",
  violet: "#8B5CF6",
  cyan: "#22D3EE",
};

const ANALYTICS_URL = "https://kratostube-analytics.netlify.app/";

/* ============================================================================
   MOCK DATA — edit / append freely
   ============================================================================ */

const MOVIES = [
  {
    id: "dune-part-two",
    title: `Dune: Part Two`,
    genre: "Sci-Fi/Adventure",
    runtime: "9:00",
    status: "editing",
    synopsis: "Recap script drafted from The Daily Binge library template — customize the bracketed beats after watching.",
    gradient: ["#1B1035", "#0E3A45"],
    accent: COLORS.violet,
    script: [
      { timestamp: "00:00", beat: "Intro & The Hook", text: `High-energy clips of the movie's most intense moments, character close-ups, and the title logo. In a world where [Core Concept], one person is about to make a decision that changes everything. This is the story of Dune: Part Two, a movie that keeps you on the edge of your seat from the very first frame. If you love stories about [Theme], then you’re in for a wild ride.` },
      { timestamp: "01:00", beat: "The Setup & Act 1", text: `Introduction of the protagonist in their daily life, the inciting incident, and the initial shift in tone. We begin with [Protagonist Name], who is just trying to live their life when suddenly [The Inciting Incident]. Everything they thought they knew is challenged when [Conflict triggers]. They realize that the world isn't what it seems, and the stakes are much higher than they anticipated.` },
      { timestamp: "03:00", beat: "The Conflict & Rising Action", text: `Montage of struggles, training, or investigation. Use fast cuts to match the intensity of the movie scenes. As the plot thickens, [Protagonist] must team up with [Supporting Characters] to face the antagonist, [Antagonist Name]. Every move they make is watched. The tension builds as they uncover a secret about [Key Plot Point]. It's a race against time, and every decision feels like a gamble.` },
      { timestamp: "06:00", beat: "The Climax & The Twist", text: `The main confrontation. Explosions, emotional dialogue, the "big reveal" scene. And just when you think you've figured it out, the movie throws a massive curveball. [The Big Twist/Reveal]! It turns out the true enemy was [Surprising Info]. Now, the showdown is unavoidable. [Protagonist] must make a choice: save themselves or save everyone else.` },
      { timestamp: "08:30", beat: "Conclusion & Outro", text: `Resolution clips, the character looking back at the journey, and the final scene. The dust finally settles, and we're left with a conclusion that hits hard. The journey wasn't easy, but the lesson learned was vital. What did you think about Dune: Part Two? Did you catch the foreshadowing in the early scenes? Let me know in the comments. Don't forget to like and subscribe for more deep dives on The Daily Binge!` },
    ],
    productionIndicators: [
      { timestamp: "00:00", type: "pacing", label: "Hook Montage Cut Rate", note: "Fast cuts on the movie's most intense frames — nothing held longer than 0.8s." },
      { timestamp: "01:00", type: "audio", label: "Original Dialogue Under VO", note: "Duck source audio -8dB under narration, let key lines peek through." },
      { timestamp: "03:00", type: "pacing", label: "Rising-Action Montage", note: "Match cut rhythm to the film's own escalation — tighten as the beat progresses." },
      { timestamp: "06:00", type: "sfx", label: "Reveal Sting", note: "Layer a riser or stinger under the twist reveal, cut to silence right before the line lands." },
    ],
    metadata: {
      canvaPrompts: [`Dramatic cinematic poster style, split screen showing [Protagonist Face] on one side and [Key Symbol/Weapon/Monster] on the other, high contrast, vibrant colors, title in bold modern font, 4k resolution, youtube thumbnail aesthetic.`],
      titleVariations: [
        `Dune: Part Two RECAP: Every Twist Explained`,
        `Dune: Part Two in 10 Minutes (No Spoilers Held Back)`,
        `You Won't Believe How Dune: Part Two Ends`,
        `Dune: Part Two: The Recap You Need Before The Sequel`,
      ],
    },
    workflow: { estimatedHours: 7, hoursLogged: 0 },
    assetVault: [{ label: "Raw Source File", path: "D:/Kratos/Raw/DunePartTwo/source_1080p.mp4" }],
  },
  {
    id: "trap",
    title: `Trap`,
    genre: "Psychological Thriller",
    runtime: "9:00",
    status: "editing",
    synopsis: "Recap script drafted from The Daily Binge library template — customize the bracketed beats after watching.",
    gradient: ["#2A0E3D", "#5B1A44"],
    accent: COLORS.violet,
    script: [
      { timestamp: "00:00", beat: "Intro & The Hook", text: `High-energy clips of the movie's most intense moments, character close-ups, and the title logo. In a world where [Core Concept], one person is about to make a decision that changes everything. This is the story of Trap, a movie that keeps you on the edge of your seat from the very first frame. If you love stories about [Theme], then you’re in for a wild ride.` },
      { timestamp: "01:00", beat: "The Setup & Act 1", text: `Introduction of the protagonist in their daily life, the inciting incident, and the initial shift in tone. We begin with [Protagonist Name], who is just trying to live their life when suddenly [The Inciting Incident]. Everything they thought they knew is challenged when [Conflict triggers]. They realize that the world isn't what it seems, and the stakes are much higher than they anticipated.` },
      { timestamp: "03:00", beat: "The Conflict & Rising Action", text: `Montage of struggles, training, or investigation. Use fast cuts to match the intensity of the movie scenes. As the plot thickens, [Protagonist] must team up with [Supporting Characters] to face the antagonist, [Antagonist Name]. Every move they make is watched. The tension builds as they uncover a secret about [Key Plot Point]. It's a race against time, and every decision feels like a gamble.` },
      { timestamp: "06:00", beat: "The Climax & The Twist", text: `The main confrontation. Explosions, emotional dialogue, the "big reveal" scene. And just when you think you've figured it out, the movie throws a massive curveball. [The Big Twist/Reveal]! It turns out the true enemy was [Surprising Info]. Now, the showdown is unavoidable. [Protagonist] must make a choice: save themselves or save everyone else.` },
      { timestamp: "08:30", beat: "Conclusion & Outro", text: `Resolution clips, the character looking back at the journey, and the final scene. The dust finally settles, and we're left with a conclusion that hits hard. The journey wasn't easy, but the lesson learned was vital. What did you think about Trap? Did you catch the foreshadowing in the early scenes? Let me know in the comments. Don't forget to like and subscribe for more deep dives on The Daily Binge!` },
    ],
    productionIndicators: [
      { timestamp: "00:00", type: "pacing", label: "Hook Montage Cut Rate", note: "Fast cuts on the movie's most intense frames — nothing held longer than 0.8s." },
      { timestamp: "01:00", type: "audio", label: "Original Dialogue Under VO", note: "Duck source audio -8dB under narration, let key lines peek through." },
      { timestamp: "03:00", type: "pacing", label: "Rising-Action Montage", note: "Match cut rhythm to the film's own escalation — tighten as the beat progresses." },
      { timestamp: "06:00", type: "sfx", label: "Reveal Sting", note: "Layer a riser or stinger under the twist reveal, cut to silence right before the line lands." },
    ],
    metadata: {
      canvaPrompts: [`Dramatic cinematic poster style, split screen showing [Protagonist Face] on one side and [Key Symbol/Weapon/Monster] on the other, high contrast, vibrant colors, title in bold modern font, 4k resolution, youtube thumbnail aesthetic.`],
      titleVariations: [
        `Trap RECAP: Every Twist Explained`,
        `Trap in 10 Minutes (No Spoilers Held Back)`,
        `You Won't Believe How Trap Ends`,
        `Trap: The Recap You Need Before The Sequel`,
      ],
    },
    workflow: { estimatedHours: 7, hoursLogged: 0 },
    assetVault: [{ label: "Raw Source File", path: "D:/Kratos/Raw/Trap/source_1080p.mp4" }],
  },
  {
    id: "alien-romulus",
    title: `Alien: Romulus`,
    genre: "Sci-Fi/Horror",
    runtime: "9:00",
    status: "editing",
    synopsis: "Recap script drafted from The Daily Binge library template — customize the bracketed beats after watching.",
    gradient: ["#101A2E", "#173049"],
    accent: COLORS.violet,
    script: [
      { timestamp: "00:00", beat: "Intro & The Hook", text: `High-energy clips of the movie's most intense moments, character close-ups, and the title logo. In a world where [Core Concept], one person is about to make a decision that changes everything. This is the story of Alien: Romulus, a movie that keeps you on the edge of your seat from the very first frame. If you love stories about [Theme], then you’re in for a wild ride.` },
      { timestamp: "01:00", beat: "The Setup & Act 1", text: `Introduction of the protagonist in their daily life, the inciting incident, and the initial shift in tone. We begin with [Protagonist Name], who is just trying to live their life when suddenly [The Inciting Incident]. Everything they thought they knew is challenged when [Conflict triggers]. They realize that the world isn't what it seems, and the stakes are much higher than they anticipated.` },
      { timestamp: "03:00", beat: "The Conflict & Rising Action", text: `Montage of struggles, training, or investigation. Use fast cuts to match the intensity of the movie scenes. As the plot thickens, [Protagonist] must team up with [Supporting Characters] to face the antagonist, [Antagonist Name]. Every move they make is watched. The tension builds as they uncover a secret about [Key Plot Point]. It's a race against time, and every decision feels like a gamble.` },
      { timestamp: "06:00", beat: "The Climax & The Twist", text: `The main confrontation. Explosions, emotional dialogue, the "big reveal" scene. And just when you think you've figured it out, the movie throws a massive curveball. [The Big Twist/Reveal]! It turns out the true enemy was [Surprising Info]. Now, the showdown is unavoidable. [Protagonist] must make a choice: save themselves or save everyone else.` },
      { timestamp: "08:30", beat: "Conclusion & Outro", text: `Resolution clips, the character looking back at the journey, and the final scene. The dust finally settles, and we're left with a conclusion that hits hard. The journey wasn't easy, but the lesson learned was vital. What did you think about Alien: Romulus? Did you catch the foreshadowing in the early scenes? Let me know in the comments. Don't forget to like and subscribe for more deep dives on The Daily Binge!` },
    ],
    productionIndicators: [
      { timestamp: "00:00", type: "pacing", label: "Hook Montage Cut Rate", note: "Fast cuts on the movie's most intense frames — nothing held longer than 0.8s." },
      { timestamp: "01:00", type: "audio", label: "Original Dialogue Under VO", note: "Duck source audio -8dB under narration, let key lines peek through." },
      { timestamp: "03:00", type: "pacing", label: "Rising-Action Montage", note: "Match cut rhythm to the film's own escalation — tighten as the beat progresses." },
      { timestamp: "06:00", type: "sfx", label: "Reveal Sting", note: "Layer a riser or stinger under the twist reveal, cut to silence right before the line lands." },
    ],
    metadata: {
      canvaPrompts: [`Dramatic cinematic poster style, split screen showing [Protagonist Face] on one side and [Key Symbol/Weapon/Monster] on the other, high contrast, vibrant colors, title in bold modern font, 4k resolution, youtube thumbnail aesthetic.`],
      titleVariations: [
        `Alien: Romulus RECAP: Every Twist Explained`,
        `Alien: Romulus in 10 Minutes (No Spoilers Held Back)`,
        `You Won't Believe How Alien: Romulus Ends`,
        `Alien: Romulus: The Recap You Need Before The Sequel`,
      ],
    },
    workflow: { estimatedHours: 7, hoursLogged: 0 },
    assetVault: [{ label: "Raw Source File", path: "D:/Kratos/Raw/AlienRomulus/source_1080p.mp4" }],
  },
  {
    id: "the-substance",
    title: `The Substance`,
    genre: "Body Horror/Thriller",
    runtime: "9:00",
    status: "editing",
    synopsis: "Recap script drafted from The Daily Binge library template — customize the bracketed beats after watching.",
    gradient: ["#151024", "#241941"],
    accent: COLORS.violet,
    script: [
      { timestamp: "00:00", beat: "Intro & The Hook", text: `High-energy clips of the movie's most intense moments, character close-ups, and the title logo. In a world where [Core Concept], one person is about to make a decision that changes everything. This is the story of The Substance, a movie that keeps you on the edge of your seat from the very first frame. If you love stories about [Theme], then you’re in for a wild ride.` },
      { timestamp: "01:00", beat: "The Setup & Act 1", text: `Introduction of the protagonist in their daily life, the inciting incident, and the initial shift in tone. We begin with [Protagonist Name], who is just trying to live their life when suddenly [The Inciting Incident]. Everything they thought they knew is challenged when [Conflict triggers]. They realize that the world isn't what it seems, and the stakes are much higher than they anticipated.` },
      { timestamp: "03:00", beat: "The Conflict & Rising Action", text: `Montage of struggles, training, or investigation. Use fast cuts to match the intensity of the movie scenes. As the plot thickens, [Protagonist] must team up with [Supporting Characters] to face the antagonist, [Antagonist Name]. Every move they make is watched. The tension builds as they uncover a secret about [Key Plot Point]. It's a race against time, and every decision feels like a gamble.` },
      { timestamp: "06:00", beat: "The Climax & The Twist", text: `The main confrontation. Explosions, emotional dialogue, the "big reveal" scene. And just when you think you've figured it out, the movie throws a massive curveball. [The Big Twist/Reveal]! It turns out the true enemy was [Surprising Info]. Now, the showdown is unavoidable. [Protagonist] must make a choice: save themselves or save everyone else.` },
      { timestamp: "08:30", beat: "Conclusion & Outro", text: `Resolution clips, the character looking back at the journey, and the final scene. The dust finally settles, and we're left with a conclusion that hits hard. The journey wasn't easy, but the lesson learned was vital. What did you think about The Substance? Did you catch the foreshadowing in the early scenes? Let me know in the comments. Don't forget to like and subscribe for more deep dives on The Daily Binge!` },
    ],
    productionIndicators: [
      { timestamp: "00:00", type: "pacing", label: "Hook Montage Cut Rate", note: "Fast cuts on the movie's most intense frames — nothing held longer than 0.8s." },
      { timestamp: "01:00", type: "audio", label: "Original Dialogue Under VO", note: "Duck source audio -8dB under narration, let key lines peek through." },
      { timestamp: "03:00", type: "pacing", label: "Rising-Action Montage", note: "Match cut rhythm to the film's own escalation — tighten as the beat progresses." },
      { timestamp: "06:00", type: "sfx", label: "Reveal Sting", note: "Layer a riser or stinger under the twist reveal, cut to silence right before the line lands." },
    ],
    metadata: {
      canvaPrompts: [`Dramatic cinematic poster style, split screen showing [Protagonist Face] on one side and [Key Symbol/Weapon/Monster] on the other, high contrast, vibrant colors, title in bold modern font, 4k resolution, youtube thumbnail aesthetic.`],
      titleVariations: [
        `The Substance RECAP: Every Twist Explained`,
        `The Substance in 10 Minutes (No Spoilers Held Back)`,
        `You Won't Believe How The Substance Ends`,
        `The Substance: The Recap You Need Before The Sequel`,
      ],
    },
    workflow: { estimatedHours: 7, hoursLogged: 0 },
    assetVault: [{ label: "Raw Source File", path: "D:/Kratos/Raw/TheSubstance/source_1080p.mp4" }],
  },
  {
    id: "longlegs",
    title: `Longlegs`,
    genre: "Horror/Crime",
    runtime: "9:00",
    status: "editing",
    synopsis: "Recap script drafted from The Daily Binge library template — customize the bracketed beats after watching.",
    gradient: ["#2E0F14", "#4A1620"],
    accent: COLORS.violet,
    script: [
      { timestamp: "00:00", beat: "Intro & The Hook", text: `High-energy clips of the movie's most intense moments, character close-ups, and the title logo. In a world where [Core Concept], one person is about to make a decision that changes everything. This is the story of Longlegs, a movie that keeps you on the edge of your seat from the very first frame. If you love stories about [Theme], then you’re in for a wild ride.` },
      { timestamp: "01:00", beat: "The Setup & Act 1", text: `Introduction of the protagonist in their daily life, the inciting incident, and the initial shift in tone. We begin with [Protagonist Name], who is just trying to live their life when suddenly [The Inciting Incident]. Everything they thought they knew is challenged when [Conflict triggers]. They realize that the world isn't what it seems, and the stakes are much higher than they anticipated.` },
      { timestamp: "03:00", beat: "The Conflict & Rising Action", text: `Montage of struggles, training, or investigation. Use fast cuts to match the intensity of the movie scenes. As the plot thickens, [Protagonist] must team up with [Supporting Characters] to face the antagonist, [Antagonist Name]. Every move they make is watched. The tension builds as they uncover a secret about [Key Plot Point]. It's a race against time, and every decision feels like a gamble.` },
      { timestamp: "06:00", beat: "The Climax & The Twist", text: `The main confrontation. Explosions, emotional dialogue, the "big reveal" scene. And just when you think you've figured it out, the movie throws a massive curveball. [The Big Twist/Reveal]! It turns out the true enemy was [Surprising Info]. Now, the showdown is unavoidable. [Protagonist] must make a choice: save themselves or save everyone else.` },
      { timestamp: "08:30", beat: "Conclusion & Outro", text: `Resolution clips, the character looking back at the journey, and the final scene. The dust finally settles, and we're left with a conclusion that hits hard. The journey wasn't easy, but the lesson learned was vital. What did you think about Longlegs? Did you catch the foreshadowing in the early scenes? Let me know in the comments. Don't forget to like and subscribe for more deep dives on The Daily Binge!` },
    ],
    productionIndicators: [
      { timestamp: "00:00", type: "pacing", label: "Hook Montage Cut Rate", note: "Fast cuts on the movie's most intense frames — nothing held longer than 0.8s." },
      { timestamp: "01:00", type: "audio", label: "Original Dialogue Under VO", note: "Duck source audio -8dB under narration, let key lines peek through." },
      { timestamp: "03:00", type: "pacing", label: "Rising-Action Montage", note: "Match cut rhythm to the film's own escalation — tighten as the beat progresses." },
      { timestamp: "06:00", type: "sfx", label: "Reveal Sting", note: "Layer a riser or stinger under the twist reveal, cut to silence right before the line lands." },
    ],
    metadata: {
      canvaPrompts: [`Dramatic cinematic poster style, split screen showing [Protagonist Face] on one side and [Key Symbol/Weapon/Monster] on the other, high contrast, vibrant colors, title in bold modern font, 4k resolution, youtube thumbnail aesthetic.`],
      titleVariations: [
        `Longlegs RECAP: Every Twist Explained`,
        `Longlegs in 10 Minutes (No Spoilers Held Back)`,
        `You Won't Believe How Longlegs Ends`,
        `Longlegs: The Recap You Need Before The Sequel`,
      ],
    },
    workflow: { estimatedHours: 7, hoursLogged: 0 },
    assetVault: [{ label: "Raw Source File", path: "D:/Kratos/Raw/Longlegs/source_1080p.mp4" }],
  },
  {
    id: "nosferatu",
    title: `Nosferatu`,
    genre: "Gothic Horror",
    runtime: "9:00",
    status: "editing",
    synopsis: "Recap script drafted from The Daily Binge library template — customize the bracketed beats after watching.",
    gradient: ["#0F1F1A", "#183A2C"],
    accent: COLORS.violet,
    script: [
      { timestamp: "00:00", beat: "Intro & The Hook", text: `High-energy clips of the movie's most intense moments, character close-ups, and the title logo. In a world where [Core Concept], one person is about to make a decision that changes everything. This is the story of Nosferatu, a movie that keeps you on the edge of your seat from the very first frame. If you love stories about [Theme], then you’re in for a wild ride.` },
      { timestamp: "01:00", beat: "The Setup & Act 1", text: `Introduction of the protagonist in their daily life, the inciting incident, and the initial shift in tone. We begin with [Protagonist Name], who is just trying to live their life when suddenly [The Inciting Incident]. Everything they thought they knew is challenged when [Conflict triggers]. They realize that the world isn't what it seems, and the stakes are much higher than they anticipated.` },
      { timestamp: "03:00", beat: "The Conflict & Rising Action", text: `Montage of struggles, training, or investigation. Use fast cuts to match the intensity of the movie scenes. As the plot thickens, [Protagonist] must team up with [Supporting Characters] to face the antagonist, [Antagonist Name]. Every move they make is watched. The tension builds as they uncover a secret about [Key Plot Point]. It's a race against time, and every decision feels like a gamble.` },
      { timestamp: "06:00", beat: "The Climax & The Twist", text: `The main confrontation. Explosions, emotional dialogue, the "big reveal" scene. And just when you think you've figured it out, the movie throws a massive curveball. [The Big Twist/Reveal]! It turns out the true enemy was [Surprising Info]. Now, the showdown is unavoidable. [Protagonist] must make a choice: save themselves or save everyone else.` },
      { timestamp: "08:30", beat: "Conclusion & Outro", text: `Resolution clips, the character looking back at the journey, and the final scene. The dust finally settles, and we're left with a conclusion that hits hard. The journey wasn't easy, but the lesson learned was vital. What did you think about Nosferatu? Did you catch the foreshadowing in the early scenes? Let me know in the comments. Don't forget to like and subscribe for more deep dives on The Daily Binge!` },
    ],
    productionIndicators: [
      { timestamp: "00:00", type: "pacing", label: "Hook Montage Cut Rate", note: "Fast cuts on the movie's most intense frames — nothing held longer than 0.8s." },
      { timestamp: "01:00", type: "audio", label: "Original Dialogue Under VO", note: "Duck source audio -8dB under narration, let key lines peek through." },
      { timestamp: "03:00", type: "pacing", label: "Rising-Action Montage", note: "Match cut rhythm to the film's own escalation — tighten as the beat progresses." },
      { timestamp: "06:00", type: "sfx", label: "Reveal Sting", note: "Layer a riser or stinger under the twist reveal, cut to silence right before the line lands." },
    ],
    metadata: {
      canvaPrompts: [`Dramatic cinematic poster style, split screen showing [Protagonist Face] on one side and [Key Symbol/Weapon/Monster] on the other, high contrast, vibrant colors, title in bold modern font, 4k resolution, youtube thumbnail aesthetic.`],
      titleVariations: [
        `Nosferatu RECAP: Every Twist Explained`,
        `Nosferatu in 10 Minutes (No Spoilers Held Back)`,
        `You Won't Believe How Nosferatu Ends`,
        `Nosferatu: The Recap You Need Before The Sequel`,
      ],
    },
    workflow: { estimatedHours: 7, hoursLogged: 0 },
    assetVault: [{ label: "Raw Source File", path: "D:/Kratos/Raw/Nosferatu/source_1080p.mp4" }],
  },
  {
    id: "civil-war",
    title: `Civil War`,
    genre: "Action/Thriller",
    runtime: "9:00",
    status: "editing",
    synopsis: "Recap script drafted from The Daily Binge library template — customize the bracketed beats after watching.",
    gradient: ["#0B1B2E", "#123B4A"],
    accent: COLORS.violet,
    script: [
      { timestamp: "00:00", beat: "Intro & The Hook", text: `High-energy clips of the movie's most intense moments, character close-ups, and the title logo. In a world where [Core Concept], one person is about to make a decision that changes everything. This is the story of Civil War, a movie that keeps you on the edge of your seat from the very first frame. If you love stories about [Theme], then you’re in for a wild ride.` },
      { timestamp: "01:00", beat: "The Setup & Act 1", text: `Introduction of the protagonist in their daily life, the inciting incident, and the initial shift in tone. We begin with [Protagonist Name], who is just trying to live their life when suddenly [The Inciting Incident]. Everything they thought they knew is challenged when [Conflict triggers]. They realize that the world isn't what it seems, and the stakes are much higher than they anticipated.` },
      { timestamp: "03:00", beat: "The Conflict & Rising Action", text: `Montage of struggles, training, or investigation. Use fast cuts to match the intensity of the movie scenes. As the plot thickens, [Protagonist] must team up with [Supporting Characters] to face the antagonist, [Antagonist Name]. Every move they make is watched. The tension builds as they uncover a secret about [Key Plot Point]. It's a race against time, and every decision feels like a gamble.` },
      { timestamp: "06:00", beat: "The Climax & The Twist", text: `The main confrontation. Explosions, emotional dialogue, the "big reveal" scene. And just when you think you've figured it out, the movie throws a massive curveball. [The Big Twist/Reveal]! It turns out the true enemy was [Surprising Info]. Now, the showdown is unavoidable. [Protagonist] must make a choice: save themselves or save everyone else.` },
      { timestamp: "08:30", beat: "Conclusion & Outro", text: `Resolution clips, the character looking back at the journey, and the final scene. The dust finally settles, and we're left with a conclusion that hits hard. The journey wasn't easy, but the lesson learned was vital. What did you think about Civil War? Did you catch the foreshadowing in the early scenes? Let me know in the comments. Don't forget to like and subscribe for more deep dives on The Daily Binge!` },
    ],
    productionIndicators: [
      { timestamp: "00:00", type: "pacing", label: "Hook Montage Cut Rate", note: "Fast cuts on the movie's most intense frames — nothing held longer than 0.8s." },
      { timestamp: "01:00", type: "audio", label: "Original Dialogue Under VO", note: "Duck source audio -8dB under narration, let key lines peek through." },
      { timestamp: "03:00", type: "pacing", label: "Rising-Action Montage", note: "Match cut rhythm to the film's own escalation — tighten as the beat progresses." },
      { timestamp: "06:00", type: "sfx", label: "Reveal Sting", note: "Layer a riser or stinger under the twist reveal, cut to silence right before the line lands." },
    ],
    metadata: {
      canvaPrompts: [`Dramatic cinematic poster style, split screen showing [Protagonist Face] on one side and [Key Symbol/Weapon/Monster] on the other, high contrast, vibrant colors, title in bold modern font, 4k resolution, youtube thumbnail aesthetic.`],
      titleVariations: [
        `Civil War RECAP: Every Twist Explained`,
        `Civil War in 10 Minutes (No Spoilers Held Back)`,
        `You Won't Believe How Civil War Ends`,
        `Civil War: The Recap You Need Before The Sequel`,
      ],
    },
    workflow: { estimatedHours: 7, hoursLogged: 0 },
    assetVault: [{ label: "Raw Source File", path: "D:/Kratos/Raw/CivilWar/source_1080p.mp4" }],
  },
  {
    id: "furiosa-a-mad-max-saga",
    title: `Furiosa: A Mad Max Saga`,
    genre: "Action/Sci-Fi",
    runtime: "9:00",
    status: "editing",
    synopsis: "Recap script drafted from The Daily Binge library template — customize the bracketed beats after watching.",
    gradient: ["#241722", "#3C1730"],
    accent: COLORS.violet,
    script: [
      { timestamp: "00:00", beat: "Intro & The Hook", text: `High-energy clips of the movie's most intense moments, character close-ups, and the title logo. In a world where [Core Concept], one person is about to make a decision that changes everything. This is the story of Furiosa: A Mad Max Saga, a movie that keeps you on the edge of your seat from the very first frame. If you love stories about [Theme], then you’re in for a wild ride.` },
      { timestamp: "01:00", beat: "The Setup & Act 1", text: `Introduction of the protagonist in their daily life, the inciting incident, and the initial shift in tone. We begin with [Protagonist Name], who is just trying to live their life when suddenly [The Inciting Incident]. Everything they thought they knew is challenged when [Conflict triggers]. They realize that the world isn't what it seems, and the stakes are much higher than they anticipated.` },
      { timestamp: "03:00", beat: "The Conflict & Rising Action", text: `Montage of struggles, training, or investigation. Use fast cuts to match the intensity of the movie scenes. As the plot thickens, [Protagonist] must team up with [Supporting Characters] to face the antagonist, [Antagonist Name]. Every move they make is watched. The tension builds as they uncover a secret about [Key Plot Point]. It's a race against time, and every decision feels like a gamble.` },
      { timestamp: "06:00", beat: "The Climax & The Twist", text: `The main confrontation. Explosions, emotional dialogue, the "big reveal" scene. And just when you think you've figured it out, the movie throws a massive curveball. [The Big Twist/Reveal]! It turns out the true enemy was [Surprising Info]. Now, the showdown is unavoidable. [Protagonist] must make a choice: save themselves or save everyone else.` },
      { timestamp: "08:30", beat: "Conclusion & Outro", text: `Resolution clips, the character looking back at the journey, and the final scene. The dust finally settles, and we're left with a conclusion that hits hard. The journey wasn't easy, but the lesson learned was vital. What did you think about Furiosa: A Mad Max Saga? Did you catch the foreshadowing in the early scenes? Let me know in the comments. Don't forget to like and subscribe for more deep dives on The Daily Binge!` },
    ],
    productionIndicators: [
      { timestamp: "00:00", type: "pacing", label: "Hook Montage Cut Rate", note: "Fast cuts on the movie's most intense frames — nothing held longer than 0.8s." },
      { timestamp: "01:00", type: "audio", label: "Original Dialogue Under VO", note: "Duck source audio -8dB under narration, let key lines peek through." },
      { timestamp: "03:00", type: "pacing", label: "Rising-Action Montage", note: "Match cut rhythm to the film's own escalation — tighten as the beat progresses." },
      { timestamp: "06:00", type: "sfx", label: "Reveal Sting", note: "Layer a riser or stinger under the twist reveal, cut to silence right before the line lands." },
    ],
    metadata: {
      canvaPrompts: [`Dramatic cinematic poster style, split screen showing [Protagonist Face] on one side and [Key Symbol/Weapon/Monster] on the other, high contrast, vibrant colors, title in bold modern font, 4k resolution, youtube thumbnail aesthetic.`],
      titleVariations: [
        `Furiosa: A Mad Max Saga RECAP: Every Twist Explained`,
        `Furiosa: A Mad Max Saga in 10 Minutes (No Spoilers Held Back)`,
        `You Won't Believe How Furiosa: A Mad Max Saga Ends`,
        `Furiosa: A Mad Max Saga: The Recap You Need Before The Sequel`,
      ],
    },
    workflow: { estimatedHours: 7, hoursLogged: 0 },
    assetVault: [{ label: "Raw Source File", path: "D:/Kratos/Raw/FuriosaAMadMaxSaga/source_1080p.mp4" }],
  },
  {
    id: "the-mastermind",
    title: `The Mastermind`,
    genre: "Crime/Drama",
    runtime: "9:00",
    status: "editing",
    synopsis: "Recap script drafted from The Daily Binge library template — customize the bracketed beats after watching.",
    gradient: ["#1A1408", "#3D2C0E"],
    accent: COLORS.violet,
    script: [
      { timestamp: "00:00", beat: "Intro & The Hook", text: `High-energy clips of the movie's most intense moments, character close-ups, and the title logo. In a world where [Core Concept], one person is about to make a decision that changes everything. This is the story of The Mastermind, a movie that keeps you on the edge of your seat from the very first frame. If you love stories about [Theme], then you’re in for a wild ride.` },
      { timestamp: "01:00", beat: "The Setup & Act 1", text: `Introduction of the protagonist in their daily life, the inciting incident, and the initial shift in tone. We begin with [Protagonist Name], who is just trying to live their life when suddenly [The Inciting Incident]. Everything they thought they knew is challenged when [Conflict triggers]. They realize that the world isn't what it seems, and the stakes are much higher than they anticipated.` },
      { timestamp: "03:00", beat: "The Conflict & Rising Action", text: `Montage of struggles, training, or investigation. Use fast cuts to match the intensity of the movie scenes. As the plot thickens, [Protagonist] must team up with [Supporting Characters] to face the antagonist, [Antagonist Name]. Every move they make is watched. The tension builds as they uncover a secret about [Key Plot Point]. It's a race against time, and every decision feels like a gamble.` },
      { timestamp: "06:00", beat: "The Climax & The Twist", text: `The main confrontation. Explosions, emotional dialogue, the "big reveal" scene. And just when you think you've figured it out, the movie throws a massive curveball. [The Big Twist/Reveal]! It turns out the true enemy was [Surprising Info]. Now, the showdown is unavoidable. [Protagonist] must make a choice: save themselves or save everyone else.` },
      { timestamp: "08:30", beat: "Conclusion & Outro", text: `Resolution clips, the character looking back at the journey, and the final scene. The dust finally settles, and we're left with a conclusion that hits hard. The journey wasn't easy, but the lesson learned was vital. What did you think about The Mastermind? Did you catch the foreshadowing in the early scenes? Let me know in the comments. Don't forget to like and subscribe for more deep dives on The Daily Binge!` },
    ],
    productionIndicators: [
      { timestamp: "00:00", type: "pacing", label: "Hook Montage Cut Rate", note: "Fast cuts on the movie's most intense frames — nothing held longer than 0.8s." },
      { timestamp: "01:00", type: "audio", label: "Original Dialogue Under VO", note: "Duck source audio -8dB under narration, let key lines peek through." },
      { timestamp: "03:00", type: "pacing", label: "Rising-Action Montage", note: "Match cut rhythm to the film's own escalation — tighten as the beat progresses." },
      { timestamp: "06:00", type: "sfx", label: "Reveal Sting", note: "Layer a riser or stinger under the twist reveal, cut to silence right before the line lands." },
    ],
    metadata: {
      canvaPrompts: [`Dramatic cinematic poster style, split screen showing [Protagonist Face] on one side and [Key Symbol/Weapon/Monster] on the other, high contrast, vibrant colors, title in bold modern font, 4k resolution, youtube thumbnail aesthetic.`],
      titleVariations: [
        `The Mastermind RECAP: Every Twist Explained`,
        `The Mastermind in 10 Minutes (No Spoilers Held Back)`,
        `You Won't Believe How The Mastermind Ends`,
        `The Mastermind: The Recap You Need Before The Sequel`,
      ],
    },
    workflow: { estimatedHours: 7, hoursLogged: 0 },
    assetVault: [{ label: "Raw Source File", path: "D:/Kratos/Raw/TheMastermind/source_1080p.mp4" }],
  },
  {
    id: "one-battle-after-another",
    title: `One Battle After Another`,
    genre: "Action/Political Thriller",
    runtime: "9:00",
    status: "editing",
    synopsis: "Recap script drafted from The Daily Binge library template — customize the bracketed beats after watching.",
    gradient: ["#101820", "#1F3A3A"],
    accent: COLORS.violet,
    script: [
      { timestamp: "00:00", beat: "Intro & The Hook", text: `High-energy clips of the movie's most intense moments, character close-ups, and the title logo. In a world where [Core Concept], one person is about to make a decision that changes everything. This is the story of One Battle After Another, a movie that keeps you on the edge of your seat from the very first frame. If you love stories about [Theme], then you’re in for a wild ride.` },
      { timestamp: "01:00", beat: "The Setup & Act 1", text: `Introduction of the protagonist in their daily life, the inciting incident, and the initial shift in tone. We begin with [Protagonist Name], who is just trying to live their life when suddenly [The Inciting Incident]. Everything they thought they knew is challenged when [Conflict triggers]. They realize that the world isn't what it seems, and the stakes are much higher than they anticipated.` },
      { timestamp: "03:00", beat: "The Conflict & Rising Action", text: `Montage of struggles, training, or investigation. Use fast cuts to match the intensity of the movie scenes. As the plot thickens, [Protagonist] must team up with [Supporting Characters] to face the antagonist, [Antagonist Name]. Every move they make is watched. The tension builds as they uncover a secret about [Key Plot Point]. It's a race against time, and every decision feels like a gamble.` },
      { timestamp: "06:00", beat: "The Climax & The Twist", text: `The main confrontation. Explosions, emotional dialogue, the "big reveal" scene. And just when you think you've figured it out, the movie throws a massive curveball. [The Big Twist/Reveal]! It turns out the true enemy was [Surprising Info]. Now, the showdown is unavoidable. [Protagonist] must make a choice: save themselves or save everyone else.` },
      { timestamp: "08:30", beat: "Conclusion & Outro", text: `Resolution clips, the character looking back at the journey, and the final scene. The dust finally settles, and we're left with a conclusion that hits hard. The journey wasn't easy, but the lesson learned was vital. What did you think about One Battle After Another? Did you catch the foreshadowing in the early scenes? Let me know in the comments. Don't forget to like and subscribe for more deep dives on The Daily Binge!` },
    ],
    productionIndicators: [
      { timestamp: "00:00", type: "pacing", label: "Hook Montage Cut Rate", note: "Fast cuts on the movie's most intense frames — nothing held longer than 0.8s." },
      { timestamp: "01:00", type: "audio", label: "Original Dialogue Under VO", note: "Duck source audio -8dB under narration, let key lines peek through." },
      { timestamp: "03:00", type: "pacing", label: "Rising-Action Montage", note: "Match cut rhythm to the film's own escalation — tighten as the beat progresses." },
      { timestamp: "06:00", type: "sfx", label: "Reveal Sting", note: "Layer a riser or stinger under the twist reveal, cut to silence right before the line lands." },
    ],
    metadata: {
      canvaPrompts: [`Dramatic cinematic poster style, split screen showing [Protagonist Face] on one side and [Key Symbol/Weapon/Monster] on the other, high contrast, vibrant colors, title in bold modern font, 4k resolution, youtube thumbnail aesthetic.`],
      titleVariations: [
        `One Battle After Another RECAP: Every Twist Explained`,
        `One Battle After Another in 10 Minutes (No Spoilers Held Back)`,
        `You Won't Believe How One Battle After Another Ends`,
        `One Battle After Another: The Recap You Need Before The Sequel`,
      ],
    },
    workflow: { estimatedHours: 7, hoursLogged: 0 },
    assetVault: [{ label: "Raw Source File", path: "D:/Kratos/Raw/OneBattleAfterAnother/source_1080p.mp4" }],
  },
  {
    id: "deadpool-wolverine",
    title: `Deadpool & Wolverine`,
    genre: "Superhero/Action",
    runtime: "9:00",
    status: "editing",
    synopsis: "Recap script drafted from The Daily Binge library template — customize the bracketed beats after watching.",
    gradient: ["#1C0A0A", "#3A1212"],
    accent: COLORS.violet,
    script: [
      { timestamp: "00:00", beat: "Intro & The Hook", text: `High-energy clips of the movie's most intense moments, character close-ups, and the title logo. In a world where [Core Concept], one person is about to make a decision that changes everything. This is the story of Deadpool & Wolverine, a movie that keeps you on the edge of your seat from the very first frame. If you love stories about [Theme], then you’re in for a wild ride.` },
      { timestamp: "01:00", beat: "The Setup & Act 1", text: `Introduction of the protagonist in their daily life, the inciting incident, and the initial shift in tone. We begin with [Protagonist Name], who is just trying to live their life when suddenly [The Inciting Incident]. Everything they thought they knew is challenged when [Conflict triggers]. They realize that the world isn't what it seems, and the stakes are much higher than they anticipated.` },
      { timestamp: "03:00", beat: "The Conflict & Rising Action", text: `Montage of struggles, training, or investigation. Use fast cuts to match the intensity of the movie scenes. As the plot thickens, [Protagonist] must team up with [Supporting Characters] to face the antagonist, [Antagonist Name]. Every move they make is watched. The tension builds as they uncover a secret about [Key Plot Point]. It's a race against time, and every decision feels like a gamble.` },
      { timestamp: "06:00", beat: "The Climax & The Twist", text: `The main confrontation. Explosions, emotional dialogue, the "big reveal" scene. And just when you think you've figured it out, the movie throws a massive curveball. [The Big Twist/Reveal]! It turns out the true enemy was [Surprising Info]. Now, the showdown is unavoidable. [Protagonist] must make a choice: save themselves or save everyone else.` },
      { timestamp: "08:30", beat: "Conclusion & Outro", text: `Resolution clips, the character looking back at the journey, and the final scene. The dust finally settles, and we're left with a conclusion that hits hard. The journey wasn't easy, but the lesson learned was vital. What did you think about Deadpool & Wolverine? Did you catch the foreshadowing in the early scenes? Let me know in the comments. Don't forget to like and subscribe for more deep dives on The Daily Binge!` },
    ],
    productionIndicators: [
      { timestamp: "00:00", type: "pacing", label: "Hook Montage Cut Rate", note: "Fast cuts on the movie's most intense frames — nothing held longer than 0.8s." },
      { timestamp: "01:00", type: "audio", label: "Original Dialogue Under VO", note: "Duck source audio -8dB under narration, let key lines peek through." },
      { timestamp: "03:00", type: "pacing", label: "Rising-Action Montage", note: "Match cut rhythm to the film's own escalation — tighten as the beat progresses." },
      { timestamp: "06:00", type: "sfx", label: "Reveal Sting", note: "Layer a riser or stinger under the twist reveal, cut to silence right before the line lands." },
    ],
    metadata: {
      canvaPrompts: [`Dramatic cinematic poster style, split screen showing [Protagonist Face] on one side and [Key Symbol/Weapon/Monster] on the other, high contrast, vibrant colors, title in bold modern font, 4k resolution, youtube thumbnail aesthetic.`],
      titleVariations: [
        `Deadpool & Wolverine RECAP: Every Twist Explained`,
        `Deadpool & Wolverine in 10 Minutes (No Spoilers Held Back)`,
        `You Won't Believe How Deadpool & Wolverine Ends`,
        `Deadpool & Wolverine: The Recap You Need Before The Sequel`,
      ],
    },
    workflow: { estimatedHours: 7, hoursLogged: 0 },
    assetVault: [{ label: "Raw Source File", path: "D:/Kratos/Raw/DeadpoolWolverine/source_1080p.mp4" }],
  },
  {
    id: "kingdom-of-the-planet-of-the-apes",
    title: `Kingdom of the Planet of the Apes`,
    genre: "Sci-Fi/Action",
    runtime: "9:00",
    status: "editing",
    synopsis: "Recap script drafted from The Daily Binge library template — customize the bracketed beats after watching.",
    gradient: ["#120A14", "#241028"],
    accent: COLORS.violet,
    script: [
      { timestamp: "00:00", beat: "Intro & The Hook", text: `High-energy clips of the movie's most intense moments, character close-ups, and the title logo. In a world where [Core Concept], one person is about to make a decision that changes everything. This is the story of Kingdom of the Planet of the Apes, a movie that keeps you on the edge of your seat from the very first frame. If you love stories about [Theme], then you’re in for a wild ride.` },
      { timestamp: "01:00", beat: "The Setup & Act 1", text: `Introduction of the protagonist in their daily life, the inciting incident, and the initial shift in tone. We begin with [Protagonist Name], who is just trying to live their life when suddenly [The Inciting Incident]. Everything they thought they knew is challenged when [Conflict triggers]. They realize that the world isn't what it seems, and the stakes are much higher than they anticipated.` },
      { timestamp: "03:00", beat: "The Conflict & Rising Action", text: `Montage of struggles, training, or investigation. Use fast cuts to match the intensity of the movie scenes. As the plot thickens, [Protagonist] must team up with [Supporting Characters] to face the antagonist, [Antagonist Name]. Every move they make is watched. The tension builds as they uncover a secret about [Key Plot Point]. It's a race against time, and every decision feels like a gamble.` },
      { timestamp: "06:00", beat: "The Climax & The Twist", text: `The main confrontation. Explosions, emotional dialogue, the "big reveal" scene. And just when you think you've figured it out, the movie throws a massive curveball. [The Big Twist/Reveal]! It turns out the true enemy was [Surprising Info]. Now, the showdown is unavoidable. [Protagonist] must make a choice: save themselves or save everyone else.` },
      { timestamp: "08:30", beat: "Conclusion & Outro", text: `Resolution clips, the character looking back at the journey, and the final scene. The dust finally settles, and we're left with a conclusion that hits hard. The journey wasn't easy, but the lesson learned was vital. What did you think about Kingdom of the Planet of the Apes? Did you catch the foreshadowing in the early scenes? Let me know in the comments. Don't forget to like and subscribe for more deep dives on The Daily Binge!` },
    ],
    productionIndicators: [
      { timestamp: "00:00", type: "pacing", label: "Hook Montage Cut Rate", note: "Fast cuts on the movie's most intense frames — nothing held longer than 0.8s." },
      { timestamp: "01:00", type: "audio", label: "Original Dialogue Under VO", note: "Duck source audio -8dB under narration, let key lines peek through." },
      { timestamp: "03:00", type: "pacing", label: "Rising-Action Montage", note: "Match cut rhythm to the film's own escalation — tighten as the beat progresses." },
      { timestamp: "06:00", type: "sfx", label: "Reveal Sting", note: "Layer a riser or stinger under the twist reveal, cut to silence right before the line lands." },
    ],
    metadata: {
      canvaPrompts: [`Dramatic cinematic poster style, split screen showing [Protagonist Face] on one side and [Key Symbol/Weapon/Monster] on the other, high contrast, vibrant colors, title in bold modern font, 4k resolution, youtube thumbnail aesthetic.`],
      titleVariations: [
        `Kingdom of the Planet of the Apes RECAP: Every Twist Explained`,
        `Kingdom of the Planet of the Apes in 10 Minutes (No Spoilers Held Back)`,
        `You Won't Believe How Kingdom of the Planet of the Apes Ends`,
        `Kingdom of the Planet of the Apes: The Recap You Need Before The Sequel`,
      ],
    },
    workflow: { estimatedHours: 7, hoursLogged: 0 },
    assetVault: [{ label: "Raw Source File", path: "D:/Kratos/Raw/KingdomOfThePlanetOfTheApes/source_1080p.mp4" }],
  },
  {
    id: "inside-out-2",
    title: `Inside Out 2`,
    genre: "Animation/Comedy",
    runtime: "9:00",
    status: "editing",
    synopsis: "Recap script drafted from The Daily Binge library template — customize the bracketed beats after watching.",
    gradient: ["#1A1A12", "#302E1A"],
    accent: COLORS.violet,
    script: [
      { timestamp: "00:00", beat: "Intro & The Hook", text: `High-energy clips of the movie's most intense moments, character close-ups, and the title logo. In a world where [Core Concept], one person is about to make a decision that changes everything. This is the story of Inside Out 2, a movie that keeps you on the edge of your seat from the very first frame. If you love stories about [Theme], then you’re in for a wild ride.` },
      { timestamp: "01:00", beat: "The Setup & Act 1", text: `Introduction of the protagonist in their daily life, the inciting incident, and the initial shift in tone. We begin with [Protagonist Name], who is just trying to live their life when suddenly [The Inciting Incident]. Everything they thought they knew is challenged when [Conflict triggers]. They realize that the world isn't what it seems, and the stakes are much higher than they anticipated.` },
      { timestamp: "03:00", beat: "The Conflict & Rising Action", text: `Montage of struggles, training, or investigation. Use fast cuts to match the intensity of the movie scenes. As the plot thickens, [Protagonist] must team up with [Supporting Characters] to face the antagonist, [Antagonist Name]. Every move they make is watched. The tension builds as they uncover a secret about [Key Plot Point]. It's a race against time, and every decision feels like a gamble.` },
      { timestamp: "06:00", beat: "The Climax & The Twist", text: `The main confrontation. Explosions, emotional dialogue, the "big reveal" scene. And just when you think you've figured it out, the movie throws a massive curveball. [The Big Twist/Reveal]! It turns out the true enemy was [Surprising Info]. Now, the showdown is unavoidable. [Protagonist] must make a choice: save themselves or save everyone else.` },
      { timestamp: "08:30", beat: "Conclusion & Outro", text: `Resolution clips, the character looking back at the journey, and the final scene. The dust finally settles, and we're left with a conclusion that hits hard. The journey wasn't easy, but the lesson learned was vital. What did you think about Inside Out 2? Did you catch the foreshadowing in the early scenes? Let me know in the comments. Don't forget to like and subscribe for more deep dives on The Daily Binge!` },
    ],
    productionIndicators: [
      { timestamp: "00:00", type: "pacing", label: "Hook Montage Cut Rate", note: "Fast cuts on the movie's most intense frames — nothing held longer than 0.8s." },
      { timestamp: "01:00", type: "audio", label: "Original Dialogue Under VO", note: "Duck source audio -8dB under narration, let key lines peek through." },
      { timestamp: "03:00", type: "pacing", label: "Rising-Action Montage", note: "Match cut rhythm to the film's own escalation — tighten as the beat progresses." },
      { timestamp: "06:00", type: "sfx", label: "Reveal Sting", note: "Layer a riser or stinger under the twist reveal, cut to silence right before the line lands." },
    ],
    metadata: {
      canvaPrompts: [`Dramatic cinematic poster style, split screen showing [Protagonist Face] on one side and [Key Symbol/Weapon/Monster] on the other, high contrast, vibrant colors, title in bold modern font, 4k resolution, youtube thumbnail aesthetic.`],
      titleVariations: [
        `Inside Out 2 RECAP: Every Twist Explained`,
        `Inside Out 2 in 10 Minutes (No Spoilers Held Back)`,
        `You Won't Believe How Inside Out 2 Ends`,
        `Inside Out 2: The Recap You Need Before The Sequel`,
      ],
    },
    workflow: { estimatedHours: 7, hoursLogged: 0 },
    assetVault: [{ label: "Raw Source File", path: "D:/Kratos/Raw/InsideOut2/source_1080p.mp4" }],
  },
  {
    id: "speak-no-evil",
    title: `Speak No Evil`,
    genre: "Psychological Thriller",
    runtime: "9:00",
    status: "editing",
    synopsis: "Recap script drafted from The Daily Binge library template — customize the bracketed beats after watching.",
    gradient: ["#211008", "#3F1C0C"],
    accent: COLORS.violet,
    script: [
      { timestamp: "00:00", beat: "Intro & The Hook", text: `High-energy clips of the movie's most intense moments, character close-ups, and the title logo. In a world where [Core Concept], one person is about to make a decision that changes everything. This is the story of Speak No Evil, a movie that keeps you on the edge of your seat from the very first frame. If you love stories about [Theme], then you’re in for a wild ride.` },
      { timestamp: "01:00", beat: "The Setup & Act 1", text: `Introduction of the protagonist in their daily life, the inciting incident, and the initial shift in tone. We begin with [Protagonist Name], who is just trying to live their life when suddenly [The Inciting Incident]. Everything they thought they knew is challenged when [Conflict triggers]. They realize that the world isn't what it seems, and the stakes are much higher than they anticipated.` },
      { timestamp: "03:00", beat: "The Conflict & Rising Action", text: `Montage of struggles, training, or investigation. Use fast cuts to match the intensity of the movie scenes. As the plot thickens, [Protagonist] must team up with [Supporting Characters] to face the antagonist, [Antagonist Name]. Every move they make is watched. The tension builds as they uncover a secret about [Key Plot Point]. It's a race against time, and every decision feels like a gamble.` },
      { timestamp: "06:00", beat: "The Climax & The Twist", text: `The main confrontation. Explosions, emotional dialogue, the "big reveal" scene. And just when you think you've figured it out, the movie throws a massive curveball. [The Big Twist/Reveal]! It turns out the true enemy was [Surprising Info]. Now, the showdown is unavoidable. [Protagonist] must make a choice: save themselves or save everyone else.` },
      { timestamp: "08:30", beat: "Conclusion & Outro", text: `Resolution clips, the character looking back at the journey, and the final scene. The dust finally settles, and we're left with a conclusion that hits hard. The journey wasn't easy, but the lesson learned was vital. What did you think about Speak No Evil? Did you catch the foreshadowing in the early scenes? Let me know in the comments. Don't forget to like and subscribe for more deep dives on The Daily Binge!` },
    ],
    productionIndicators: [
      { timestamp: "00:00", type: "pacing", label: "Hook Montage Cut Rate", note: "Fast cuts on the movie's most intense frames — nothing held longer than 0.8s." },
      { timestamp: "01:00", type: "audio", label: "Original Dialogue Under VO", note: "Duck source audio -8dB under narration, let key lines peek through." },
      { timestamp: "03:00", type: "pacing", label: "Rising-Action Montage", note: "Match cut rhythm to the film's own escalation — tighten as the beat progresses." },
      { timestamp: "06:00", type: "sfx", label: "Reveal Sting", note: "Layer a riser or stinger under the twist reveal, cut to silence right before the line lands." },
    ],
    metadata: {
      canvaPrompts: [`Dramatic cinematic poster style, split screen showing [Protagonist Face] on one side and [Key Symbol/Weapon/Monster] on the other, high contrast, vibrant colors, title in bold modern font, 4k resolution, youtube thumbnail aesthetic.`],
      titleVariations: [
        `Speak No Evil RECAP: Every Twist Explained`,
        `Speak No Evil in 10 Minutes (No Spoilers Held Back)`,
        `You Won't Believe How Speak No Evil Ends`,
        `Speak No Evil: The Recap You Need Before The Sequel`,
      ],
    },
    workflow: { estimatedHours: 7, hoursLogged: 0 },
    assetVault: [{ label: "Raw Source File", path: "D:/Kratos/Raw/SpeakNoEvil/source_1080p.mp4" }],
  },
  {
    id: "the-wild-robot",
    title: `The Wild Robot`,
    genre: "Animation/Sci-Fi",
    runtime: "9:00",
    status: "editing",
    synopsis: "Recap script drafted from The Daily Binge library template — customize the bracketed beats after watching.",
    gradient: ["#0E1712", "#1C2E22"],
    accent: COLORS.violet,
    script: [
      { timestamp: "00:00", beat: "Intro & The Hook", text: `High-energy clips of the movie's most intense moments, character close-ups, and the title logo. In a world where [Core Concept], one person is about to make a decision that changes everything. This is the story of The Wild Robot, a movie that keeps you on the edge of your seat from the very first frame. If you love stories about [Theme], then you’re in for a wild ride.` },
      { timestamp: "01:00", beat: "The Setup & Act 1", text: `Introduction of the protagonist in their daily life, the inciting incident, and the initial shift in tone. We begin with [Protagonist Name], who is just trying to live their life when suddenly [The Inciting Incident]. Everything they thought they knew is challenged when [Conflict triggers]. They realize that the world isn't what it seems, and the stakes are much higher than they anticipated.` },
      { timestamp: "03:00", beat: "The Conflict & Rising Action", text: `Montage of struggles, training, or investigation. Use fast cuts to match the intensity of the movie scenes. As the plot thickens, [Protagonist] must team up with [Supporting Characters] to face the antagonist, [Antagonist Name]. Every move they make is watched. The tension builds as they uncover a secret about [Key Plot Point]. It's a race against time, and every decision feels like a gamble.` },
      { timestamp: "06:00", beat: "The Climax & The Twist", text: `The main confrontation. Explosions, emotional dialogue, the "big reveal" scene. And just when you think you've figured it out, the movie throws a massive curveball. [The Big Twist/Reveal]! It turns out the true enemy was [Surprising Info]. Now, the showdown is unavoidable. [Protagonist] must make a choice: save themselves or save everyone else.` },
      { timestamp: "08:30", beat: "Conclusion & Outro", text: `Resolution clips, the character looking back at the journey, and the final scene. The dust finally settles, and we're left with a conclusion that hits hard. The journey wasn't easy, but the lesson learned was vital. What did you think about The Wild Robot? Did you catch the foreshadowing in the early scenes? Let me know in the comments. Don't forget to like and subscribe for more deep dives on The Daily Binge!` },
    ],
    productionIndicators: [
      { timestamp: "00:00", type: "pacing", label: "Hook Montage Cut Rate", note: "Fast cuts on the movie's most intense frames — nothing held longer than 0.8s." },
      { timestamp: "01:00", type: "audio", label: "Original Dialogue Under VO", note: "Duck source audio -8dB under narration, let key lines peek through." },
      { timestamp: "03:00", type: "pacing", label: "Rising-Action Montage", note: "Match cut rhythm to the film's own escalation — tighten as the beat progresses." },
      { timestamp: "06:00", type: "sfx", label: "Reveal Sting", note: "Layer a riser or stinger under the twist reveal, cut to silence right before the line lands." },
    ],
    metadata: {
      canvaPrompts: [`Dramatic cinematic poster style, split screen showing [Protagonist Face] on one side and [Key Symbol/Weapon/Monster] on the other, high contrast, vibrant colors, title in bold modern font, 4k resolution, youtube thumbnail aesthetic.`],
      titleVariations: [
        `The Wild Robot RECAP: Every Twist Explained`,
        `The Wild Robot in 10 Minutes (No Spoilers Held Back)`,
        `You Won't Believe How The Wild Robot Ends`,
        `The Wild Robot: The Recap You Need Before The Sequel`,
      ],
    },
    workflow: { estimatedHours: 7, hoursLogged: 0 },
    assetVault: [{ label: "Raw Source File", path: "D:/Kratos/Raw/TheWildRobot/source_1080p.mp4" }],
  },
  {
    id: "beetlejuice-beetlejuice",
    title: `Beetlejuice Beetlejuice`,
    genre: "Fantasy/Comedy",
    runtime: "9:00",
    status: "editing",
    synopsis: "Recap script drafted from The Daily Binge library template — customize the bracketed beats after watching.",
    gradient: ["#1B1035", "#0E3A45"],
    accent: COLORS.violet,
    script: [
      { timestamp: "00:00", beat: "Intro & The Hook", text: `High-energy clips of the movie's most intense moments, character close-ups, and the title logo. In a world where [Core Concept], one person is about to make a decision that changes everything. This is the story of Beetlejuice Beetlejuice, a movie that keeps you on the edge of your seat from the very first frame. If you love stories about [Theme], then you’re in for a wild ride.` },
      { timestamp: "01:00", beat: "The Setup & Act 1", text: `Introduction of the protagonist in their daily life, the inciting incident, and the initial shift in tone. We begin with [Protagonist Name], who is just trying to live their life when suddenly [The Inciting Incident]. Everything they thought they knew is challenged when [Conflict triggers]. They realize that the world isn't what it seems, and the stakes are much higher than they anticipated.` },
      { timestamp: "03:00", beat: "The Conflict & Rising Action", text: `Montage of struggles, training, or investigation. Use fast cuts to match the intensity of the movie scenes. As the plot thickens, [Protagonist] must team up with [Supporting Characters] to face the antagonist, [Antagonist Name]. Every move they make is watched. The tension builds as they uncover a secret about [Key Plot Point]. It's a race against time, and every decision feels like a gamble.` },
      { timestamp: "06:00", beat: "The Climax & The Twist", text: `The main confrontation. Explosions, emotional dialogue, the "big reveal" scene. And just when you think you've figured it out, the movie throws a massive curveball. [The Big Twist/Reveal]! It turns out the true enemy was [Surprising Info]. Now, the showdown is unavoidable. [Protagonist] must make a choice: save themselves or save everyone else.` },
      { timestamp: "08:30", beat: "Conclusion & Outro", text: `Resolution clips, the character looking back at the journey, and the final scene. The dust finally settles, and we're left with a conclusion that hits hard. The journey wasn't easy, but the lesson learned was vital. What did you think about Beetlejuice Beetlejuice? Did you catch the foreshadowing in the early scenes? Let me know in the comments. Don't forget to like and subscribe for more deep dives on The Daily Binge!` },
    ],
    productionIndicators: [
      { timestamp: "00:00", type: "pacing", label: "Hook Montage Cut Rate", note: "Fast cuts on the movie's most intense frames — nothing held longer than 0.8s." },
      { timestamp: "01:00", type: "audio", label: "Original Dialogue Under VO", note: "Duck source audio -8dB under narration, let key lines peek through." },
      { timestamp: "03:00", type: "pacing", label: "Rising-Action Montage", note: "Match cut rhythm to the film's own escalation — tighten as the beat progresses." },
      { timestamp: "06:00", type: "sfx", label: "Reveal Sting", note: "Layer a riser or stinger under the twist reveal, cut to silence right before the line lands." },
    ],
    metadata: {
      canvaPrompts: [`Dramatic cinematic poster style, split screen showing [Protagonist Face] on one side and [Key Symbol/Weapon/Monster] on the other, high contrast, vibrant colors, title in bold modern font, 4k resolution, youtube thumbnail aesthetic.`],
      titleVariations: [
        `Beetlejuice Beetlejuice RECAP: Every Twist Explained`,
        `Beetlejuice Beetlejuice in 10 Minutes (No Spoilers Held Back)`,
        `You Won't Believe How Beetlejuice Beetlejuice Ends`,
        `Beetlejuice Beetlejuice: The Recap You Need Before The Sequel`,
      ],
    },
    workflow: { estimatedHours: 7, hoursLogged: 0 },
    assetVault: [{ label: "Raw Source File", path: "D:/Kratos/Raw/BeetlejuiceBeetlejuice/source_1080p.mp4" }],
  },
  {
    id: "gladiator-ii",
    title: `Gladiator II`,
    genre: "Action/Historical",
    runtime: "9:00",
    status: "editing",
    synopsis: "Recap script drafted from The Daily Binge library template — customize the bracketed beats after watching.",
    gradient: ["#2A0E3D", "#5B1A44"],
    accent: COLORS.violet,
    script: [
      { timestamp: "00:00", beat: "Intro & The Hook", text: `High-energy clips of the movie's most intense moments, character close-ups, and the title logo. In a world where [Core Concept], one person is about to make a decision that changes everything. This is the story of Gladiator II, a movie that keeps you on the edge of your seat from the very first frame. If you love stories about [Theme], then you’re in for a wild ride.` },
      { timestamp: "01:00", beat: "The Setup & Act 1", text: `Introduction of the protagonist in their daily life, the inciting incident, and the initial shift in tone. We begin with [Protagonist Name], who is just trying to live their life when suddenly [The Inciting Incident]. Everything they thought they knew is challenged when [Conflict triggers]. They realize that the world isn't what it seems, and the stakes are much higher than they anticipated.` },
      { timestamp: "03:00", beat: "The Conflict & Rising Action", text: `Montage of struggles, training, or investigation. Use fast cuts to match the intensity of the movie scenes. As the plot thickens, [Protagonist] must team up with [Supporting Characters] to face the antagonist, [Antagonist Name]. Every move they make is watched. The tension builds as they uncover a secret about [Key Plot Point]. It's a race against time, and every decision feels like a gamble.` },
      { timestamp: "06:00", beat: "The Climax & The Twist", text: `The main confrontation. Explosions, emotional dialogue, the "big reveal" scene. And just when you think you've figured it out, the movie throws a massive curveball. [The Big Twist/Reveal]! It turns out the true enemy was [Surprising Info]. Now, the showdown is unavoidable. [Protagonist] must make a choice: save themselves or save everyone else.` },
      { timestamp: "08:30", beat: "Conclusion & Outro", text: `Resolution clips, the character looking back at the journey, and the final scene. The dust finally settles, and we're left with a conclusion that hits hard. The journey wasn't easy, but the lesson learned was vital. What did you think about Gladiator II? Did you catch the foreshadowing in the early scenes? Let me know in the comments. Don't forget to like and subscribe for more deep dives on The Daily Binge!` },
    ],
    productionIndicators: [
      { timestamp: "00:00", type: "pacing", label: "Hook Montage Cut Rate", note: "Fast cuts on the movie's most intense frames — nothing held longer than 0.8s." },
      { timestamp: "01:00", type: "audio", label: "Original Dialogue Under VO", note: "Duck source audio -8dB under narration, let key lines peek through." },
      { timestamp: "03:00", type: "pacing", label: "Rising-Action Montage", note: "Match cut rhythm to the film's own escalation — tighten as the beat progresses." },
      { timestamp: "06:00", type: "sfx", label: "Reveal Sting", note: "Layer a riser or stinger under the twist reveal, cut to silence right before the line lands." },
    ],
    metadata: {
      canvaPrompts: [`Dramatic cinematic poster style, split screen showing [Protagonist Face] on one side and [Key Symbol/Weapon/Monster] on the other, high contrast, vibrant colors, title in bold modern font, 4k resolution, youtube thumbnail aesthetic.`],
      titleVariations: [
        `Gladiator II RECAP: Every Twist Explained`,
        `Gladiator II in 10 Minutes (No Spoilers Held Back)`,
        `You Won't Believe How Gladiator II Ends`,
        `Gladiator II: The Recap You Need Before The Sequel`,
      ],
    },
    workflow: { estimatedHours: 7, hoursLogged: 0 },
    assetVault: [{ label: "Raw Source File", path: "D:/Kratos/Raw/GladiatorII/source_1080p.mp4" }],
  },
  {
    id: "wolfs",
    title: `Wolfs`,
    genre: "Action/Comedy",
    runtime: "9:00",
    status: "editing",
    synopsis: "Recap script drafted from The Daily Binge library template — customize the bracketed beats after watching.",
    gradient: ["#101A2E", "#173049"],
    accent: COLORS.violet,
    script: [
      { timestamp: "00:00", beat: "Intro & The Hook", text: `High-energy clips of the movie's most intense moments, character close-ups, and the title logo. In a world where [Core Concept], one person is about to make a decision that changes everything. This is the story of Wolfs, a movie that keeps you on the edge of your seat from the very first frame. If you love stories about [Theme], then you’re in for a wild ride.` },
      { timestamp: "01:00", beat: "The Setup & Act 1", text: `Introduction of the protagonist in their daily life, the inciting incident, and the initial shift in tone. We begin with [Protagonist Name], who is just trying to live their life when suddenly [The Inciting Incident]. Everything they thought they knew is challenged when [Conflict triggers]. They realize that the world isn't what it seems, and the stakes are much higher than they anticipated.` },
      { timestamp: "03:00", beat: "The Conflict & Rising Action", text: `Montage of struggles, training, or investigation. Use fast cuts to match the intensity of the movie scenes. As the plot thickens, [Protagonist] must team up with [Supporting Characters] to face the antagonist, [Antagonist Name]. Every move they make is watched. The tension builds as they uncover a secret about [Key Plot Point]. It's a race against time, and every decision feels like a gamble.` },
      { timestamp: "06:00", beat: "The Climax & The Twist", text: `The main confrontation. Explosions, emotional dialogue, the "big reveal" scene. And just when you think you've figured it out, the movie throws a massive curveball. [The Big Twist/Reveal]! It turns out the true enemy was [Surprising Info]. Now, the showdown is unavoidable. [Protagonist] must make a choice: save themselves or save everyone else.` },
      { timestamp: "08:30", beat: "Conclusion & Outro", text: `Resolution clips, the character looking back at the journey, and the final scene. The dust finally settles, and we're left with a conclusion that hits hard. The journey wasn't easy, but the lesson learned was vital. What did you think about Wolfs? Did you catch the foreshadowing in the early scenes? Let me know in the comments. Don't forget to like and subscribe for more deep dives on The Daily Binge!` },
    ],
    productionIndicators: [
      { timestamp: "00:00", type: "pacing", label: "Hook Montage Cut Rate", note: "Fast cuts on the movie's most intense frames — nothing held longer than 0.8s." },
      { timestamp: "01:00", type: "audio", label: "Original Dialogue Under VO", note: "Duck source audio -8dB under narration, let key lines peek through." },
      { timestamp: "03:00", type: "pacing", label: "Rising-Action Montage", note: "Match cut rhythm to the film's own escalation — tighten as the beat progresses." },
      { timestamp: "06:00", type: "sfx", label: "Reveal Sting", note: "Layer a riser or stinger under the twist reveal, cut to silence right before the line lands." },
    ],
    metadata: {
      canvaPrompts: [`Dramatic cinematic poster style, split screen showing [Protagonist Face] on one side and [Key Symbol/Weapon/Monster] on the other, high contrast, vibrant colors, title in bold modern font, 4k resolution, youtube thumbnail aesthetic.`],
      titleVariations: [
        `Wolfs RECAP: Every Twist Explained`,
        `Wolfs in 10 Minutes (No Spoilers Held Back)`,
        `You Won't Believe How Wolfs Ends`,
        `Wolfs: The Recap You Need Before The Sequel`,
      ],
    },
    workflow: { estimatedHours: 7, hoursLogged: 0 },
    assetVault: [{ label: "Raw Source File", path: "D:/Kratos/Raw/Wolfs/source_1080p.mp4" }],
  },
  {
    id: "joker-folie-deux",
    title: `Joker: Folie à Deux`,
    genre: "Psychological Drama",
    runtime: "9:00",
    status: "editing",
    synopsis: "Recap script drafted from The Daily Binge library template — customize the bracketed beats after watching.",
    gradient: ["#151024", "#241941"],
    accent: COLORS.violet,
    script: [
      { timestamp: "00:00", beat: "Intro & The Hook", text: `High-energy clips of the movie's most intense moments, character close-ups, and the title logo. In a world where [Core Concept], one person is about to make a decision that changes everything. This is the story of Joker: Folie à Deux, a movie that keeps you on the edge of your seat from the very first frame. If you love stories about [Theme], then you’re in for a wild ride.` },
      { timestamp: "01:00", beat: "The Setup & Act 1", text: `Introduction of the protagonist in their daily life, the inciting incident, and the initial shift in tone. We begin with [Protagonist Name], who is just trying to live their life when suddenly [The Inciting Incident]. Everything they thought they knew is challenged when [Conflict triggers]. They realize that the world isn't what it seems, and the stakes are much higher than they anticipated.` },
      { timestamp: "03:00", beat: "The Conflict & Rising Action", text: `Montage of struggles, training, or investigation. Use fast cuts to match the intensity of the movie scenes. As the plot thickens, [Protagonist] must team up with [Supporting Characters] to face the antagonist, [Antagonist Name]. Every move they make is watched. The tension builds as they uncover a secret about [Key Plot Point]. It's a race against time, and every decision feels like a gamble.` },
      { timestamp: "06:00", beat: "The Climax & The Twist", text: `The main confrontation. Explosions, emotional dialogue, the "big reveal" scene. And just when you think you've figured it out, the movie throws a massive curveball. [The Big Twist/Reveal]! It turns out the true enemy was [Surprising Info]. Now, the showdown is unavoidable. [Protagonist] must make a choice: save themselves or save everyone else.` },
      { timestamp: "08:30", beat: "Conclusion & Outro", text: `Resolution clips, the character looking back at the journey, and the final scene. The dust finally settles, and we're left with a conclusion that hits hard. The journey wasn't easy, but the lesson learned was vital. What did you think about Joker: Folie à Deux? Did you catch the foreshadowing in the early scenes? Let me know in the comments. Don't forget to like and subscribe for more deep dives on The Daily Binge!` },
    ],
    productionIndicators: [
      { timestamp: "00:00", type: "pacing", label: "Hook Montage Cut Rate", note: "Fast cuts on the movie's most intense frames — nothing held longer than 0.8s." },
      { timestamp: "01:00", type: "audio", label: "Original Dialogue Under VO", note: "Duck source audio -8dB under narration, let key lines peek through." },
      { timestamp: "03:00", type: "pacing", label: "Rising-Action Montage", note: "Match cut rhythm to the film's own escalation — tighten as the beat progresses." },
      { timestamp: "06:00", type: "sfx", label: "Reveal Sting", note: "Layer a riser or stinger under the twist reveal, cut to silence right before the line lands." },
    ],
    metadata: {
      canvaPrompts: [`Dramatic cinematic poster style, split screen showing [Protagonist Face] on one side and [Key Symbol/Weapon/Monster] on the other, high contrast, vibrant colors, title in bold modern font, 4k resolution, youtube thumbnail aesthetic.`],
      titleVariations: [
        `Joker: Folie à Deux RECAP: Every Twist Explained`,
        `Joker: Folie à Deux in 10 Minutes (No Spoilers Held Back)`,
        `You Won't Believe How Joker: Folie à Deux Ends`,
        `Joker: Folie à Deux: The Recap You Need Before The Sequel`,
      ],
    },
    workflow: { estimatedHours: 7, hoursLogged: 0 },
    assetVault: [{ label: "Raw Source File", path: "D:/Kratos/Raw/JokerFolieDeux/source_1080p.mp4" }],
  },
  {
    id: "wicked",
    title: `Wicked`,
    genre: "Musical/Fantasy",
    runtime: "9:00",
    status: "editing",
    synopsis: "Recap script drafted from The Daily Binge library template — customize the bracketed beats after watching.",
    gradient: ["#2E0F14", "#4A1620"],
    accent: COLORS.violet,
    script: [
      { timestamp: "00:00", beat: "Intro & The Hook", text: `High-energy clips of the movie's most intense moments, character close-ups, and the title logo. In a world where [Core Concept], one person is about to make a decision that changes everything. This is the story of Wicked, a movie that keeps you on the edge of your seat from the very first frame. If you love stories about [Theme], then you’re in for a wild ride.` },
      { timestamp: "01:00", beat: "The Setup & Act 1", text: `Introduction of the protagonist in their daily life, the inciting incident, and the initial shift in tone. We begin with [Protagonist Name], who is just trying to live their life when suddenly [The Inciting Incident]. Everything they thought they knew is challenged when [Conflict triggers]. They realize that the world isn't what it seems, and the stakes are much higher than they anticipated.` },
      { timestamp: "03:00", beat: "The Conflict & Rising Action", text: `Montage of struggles, training, or investigation. Use fast cuts to match the intensity of the movie scenes. As the plot thickens, [Protagonist] must team up with [Supporting Characters] to face the antagonist, [Antagonist Name]. Every move they make is watched. The tension builds as they uncover a secret about [Key Plot Point]. It's a race against time, and every decision feels like a gamble.` },
      { timestamp: "06:00", beat: "The Climax & The Twist", text: `The main confrontation. Explosions, emotional dialogue, the "big reveal" scene. And just when you think you've figured it out, the movie throws a massive curveball. [The Big Twist/Reveal]! It turns out the true enemy was [Surprising Info]. Now, the showdown is unavoidable. [Protagonist] must make a choice: save themselves or save everyone else.` },
      { timestamp: "08:30", beat: "Conclusion & Outro", text: `Resolution clips, the character looking back at the journey, and the final scene. The dust finally settles, and we're left with a conclusion that hits hard. The journey wasn't easy, but the lesson learned was vital. What did you think about Wicked? Did you catch the foreshadowing in the early scenes? Let me know in the comments. Don't forget to like and subscribe for more deep dives on The Daily Binge!` },
    ],
    productionIndicators: [
      { timestamp: "00:00", type: "pacing", label: "Hook Montage Cut Rate", note: "Fast cuts on the movie's most intense frames — nothing held longer than 0.8s." },
      { timestamp: "01:00", type: "audio", label: "Original Dialogue Under VO", note: "Duck source audio -8dB under narration, let key lines peek through." },
      { timestamp: "03:00", type: "pacing", label: "Rising-Action Montage", note: "Match cut rhythm to the film's own escalation — tighten as the beat progresses." },
      { timestamp: "06:00", type: "sfx", label: "Reveal Sting", note: "Layer a riser or stinger under the twist reveal, cut to silence right before the line lands." },
    ],
    metadata: {
      canvaPrompts: [`Dramatic cinematic poster style, split screen showing [Protagonist Face] on one side and [Key Symbol/Weapon/Monster] on the other, high contrast, vibrant colors, title in bold modern font, 4k resolution, youtube thumbnail aesthetic.`],
      titleVariations: [
        `Wicked RECAP: Every Twist Explained`,
        `Wicked in 10 Minutes (No Spoilers Held Back)`,
        `You Won't Believe How Wicked Ends`,
        `Wicked: The Recap You Need Before The Sequel`,
      ],
    },
    workflow: { estimatedHours: 7, hoursLogged: 0 },
    assetVault: [{ label: "Raw Source File", path: "D:/Kratos/Raw/Wicked/source_1080p.mp4" }],
  },
  {
    id: "monkey-man",
    title: `Monkey Man`,
    genre: "Action/Thriller",
    runtime: "9:00",
    status: "editing",
    synopsis: "Recap script drafted from The Daily Binge library template — customize the bracketed beats after watching.",
    gradient: ["#0F1F1A", "#183A2C"],
    accent: COLORS.violet,
    script: [
      { timestamp: "00:00", beat: "Intro & The Hook", text: `High-energy clips of the movie's most intense moments, character close-ups, and the title logo. In a world where [Core Concept], one person is about to make a decision that changes everything. This is the story of Monkey Man, a movie that keeps you on the edge of your seat from the very first frame. If you love stories about [Theme], then you’re in for a wild ride.` },
      { timestamp: "01:00", beat: "The Setup & Act 1", text: `Introduction of the protagonist in their daily life, the inciting incident, and the initial shift in tone. We begin with [Protagonist Name], who is just trying to live their life when suddenly [The Inciting Incident]. Everything they thought they knew is challenged when [Conflict triggers]. They realize that the world isn't what it seems, and the stakes are much higher than they anticipated.` },
      { timestamp: "03:00", beat: "The Conflict & Rising Action", text: `Montage of struggles, training, or investigation. Use fast cuts to match the intensity of the movie scenes. As the plot thickens, [Protagonist] must team up with [Supporting Characters] to face the antagonist, [Antagonist Name]. Every move they make is watched. The tension builds as they uncover a secret about [Key Plot Point]. It's a race against time, and every decision feels like a gamble.` },
      { timestamp: "06:00", beat: "The Climax & The Twist", text: `The main confrontation. Explosions, emotional dialogue, the "big reveal" scene. And just when you think you've figured it out, the movie throws a massive curveball. [The Big Twist/Reveal]! It turns out the true enemy was [Surprising Info]. Now, the showdown is unavoidable. [Protagonist] must make a choice: save themselves or save everyone else.` },
      { timestamp: "08:30", beat: "Conclusion & Outro", text: `Resolution clips, the character looking back at the journey, and the final scene. The dust finally settles, and we're left with a conclusion that hits hard. The journey wasn't easy, but the lesson learned was vital. What did you think about Monkey Man? Did you catch the foreshadowing in the early scenes? Let me know in the comments. Don't forget to like and subscribe for more deep dives on The Daily Binge!` },
    ],
    productionIndicators: [
      { timestamp: "00:00", type: "pacing", label: "Hook Montage Cut Rate", note: "Fast cuts on the movie's most intense frames — nothing held longer than 0.8s." },
      { timestamp: "01:00", type: "audio", label: "Original Dialogue Under VO", note: "Duck source audio -8dB under narration, let key lines peek through." },
      { timestamp: "03:00", type: "pacing", label: "Rising-Action Montage", note: "Match cut rhythm to the film's own escalation — tighten as the beat progresses." },
      { timestamp: "06:00", type: "sfx", label: "Reveal Sting", note: "Layer a riser or stinger under the twist reveal, cut to silence right before the line lands." },
    ],
    metadata: {
      canvaPrompts: [`Dramatic cinematic poster style, split screen showing [Protagonist Face] on one side and [Key Symbol/Weapon/Monster] on the other, high contrast, vibrant colors, title in bold modern font, 4k resolution, youtube thumbnail aesthetic.`],
      titleVariations: [
        `Monkey Man RECAP: Every Twist Explained`,
        `Monkey Man in 10 Minutes (No Spoilers Held Back)`,
        `You Won't Believe How Monkey Man Ends`,
        `Monkey Man: The Recap You Need Before The Sequel`,
      ],
    },
    workflow: { estimatedHours: 7, hoursLogged: 0 },
    assetVault: [{ label: "Raw Source File", path: "D:/Kratos/Raw/MonkeyMan/source_1080p.mp4" }],
  },
  {
    id: "abigail",
    title: `Abigail`,
    genre: "Horror/Thriller",
    runtime: "9:00",
    status: "editing",
    synopsis: "Recap script drafted from The Daily Binge library template — customize the bracketed beats after watching.",
    gradient: ["#0B1B2E", "#123B4A"],
    accent: COLORS.violet,
    script: [
      { timestamp: "00:00", beat: "Intro & The Hook", text: `High-energy clips of the movie's most intense moments, character close-ups, and the title logo. In a world where [Core Concept], one person is about to make a decision that changes everything. This is the story of Abigail, a movie that keeps you on the edge of your seat from the very first frame. If you love stories about [Theme], then you’re in for a wild ride.` },
      { timestamp: "01:00", beat: "The Setup & Act 1", text: `Introduction of the protagonist in their daily life, the inciting incident, and the initial shift in tone. We begin with [Protagonist Name], who is just trying to live their life when suddenly [The Inciting Incident]. Everything they thought they knew is challenged when [Conflict triggers]. They realize that the world isn't what it seems, and the stakes are much higher than they anticipated.` },
      { timestamp: "03:00", beat: "The Conflict & Rising Action", text: `Montage of struggles, training, or investigation. Use fast cuts to match the intensity of the movie scenes. As the plot thickens, [Protagonist] must team up with [Supporting Characters] to face the antagonist, [Antagonist Name]. Every move they make is watched. The tension builds as they uncover a secret about [Key Plot Point]. It's a race against time, and every decision feels like a gamble.` },
      { timestamp: "06:00", beat: "The Climax & The Twist", text: `The main confrontation. Explosions, emotional dialogue, the "big reveal" scene. And just when you think you've figured it out, the movie throws a massive curveball. [The Big Twist/Reveal]! It turns out the true enemy was [Surprising Info]. Now, the showdown is unavoidable. [Protagonist] must make a choice: save themselves or save everyone else.` },
      { timestamp: "08:30", beat: "Conclusion & Outro", text: `Resolution clips, the character looking back at the journey, and the final scene. The dust finally settles, and we're left with a conclusion that hits hard. The journey wasn't easy, but the lesson learned was vital. What did you think about Abigail? Did you catch the foreshadowing in the early scenes? Let me know in the comments. Don't forget to like and subscribe for more deep dives on The Daily Binge!` },
    ],
    productionIndicators: [
      { timestamp: "00:00", type: "pacing", label: "Hook Montage Cut Rate", note: "Fast cuts on the movie's most intense frames — nothing held longer than 0.8s." },
      { timestamp: "01:00", type: "audio", label: "Original Dialogue Under VO", note: "Duck source audio -8dB under narration, let key lines peek through." },
      { timestamp: "03:00", type: "pacing", label: "Rising-Action Montage", note: "Match cut rhythm to the film's own escalation — tighten as the beat progresses." },
      { timestamp: "06:00", type: "sfx", label: "Reveal Sting", note: "Layer a riser or stinger under the twist reveal, cut to silence right before the line lands." },
    ],
    metadata: {
      canvaPrompts: [`Dramatic cinematic poster style, split screen showing [Protagonist Face] on one side and [Key Symbol/Weapon/Monster] on the other, high contrast, vibrant colors, title in bold modern font, 4k resolution, youtube thumbnail aesthetic.`],
      titleVariations: [
        `Abigail RECAP: Every Twist Explained`,
        `Abigail in 10 Minutes (No Spoilers Held Back)`,
        `You Won't Believe How Abigail Ends`,
        `Abigail: The Recap You Need Before The Sequel`,
      ],
    },
    workflow: { estimatedHours: 7, hoursLogged: 0 },
    assetVault: [{ label: "Raw Source File", path: "D:/Kratos/Raw/Abigail/source_1080p.mp4" }],
  },
  {
    id: "hit-man",
    title: `Hit Man`,
    genre: "Action/Comedy",
    runtime: "9:00",
    status: "editing",
    synopsis: "Recap script drafted from The Daily Binge library template — customize the bracketed beats after watching.",
    gradient: ["#241722", "#3C1730"],
    accent: COLORS.violet,
    script: [
      { timestamp: "00:00", beat: "Intro & The Hook", text: `High-energy clips of the movie's most intense moments, character close-ups, and the title logo. In a world where [Core Concept], one person is about to make a decision that changes everything. This is the story of Hit Man, a movie that keeps you on the edge of your seat from the very first frame. If you love stories about [Theme], then you’re in for a wild ride.` },
      { timestamp: "01:00", beat: "The Setup & Act 1", text: `Introduction of the protagonist in their daily life, the inciting incident, and the initial shift in tone. We begin with [Protagonist Name], who is just trying to live their life when suddenly [The Inciting Incident]. Everything they thought they knew is challenged when [Conflict triggers]. They realize that the world isn't what it seems, and the stakes are much higher than they anticipated.` },
      { timestamp: "03:00", beat: "The Conflict & Rising Action", text: `Montage of struggles, training, or investigation. Use fast cuts to match the intensity of the movie scenes. As the plot thickens, [Protagonist] must team up with [Supporting Characters] to face the antagonist, [Antagonist Name]. Every move they make is watched. The tension builds as they uncover a secret about [Key Plot Point]. It's a race against time, and every decision feels like a gamble.` },
      { timestamp: "06:00", beat: "The Climax & The Twist", text: `The main confrontation. Explosions, emotional dialogue, the "big reveal" scene. And just when you think you've figured it out, the movie throws a massive curveball. [The Big Twist/Reveal]! It turns out the true enemy was [Surprising Info]. Now, the showdown is unavoidable. [Protagonist] must make a choice: save themselves or save everyone else.` },
      { timestamp: "08:30", beat: "Conclusion & Outro", text: `Resolution clips, the character looking back at the journey, and the final scene. The dust finally settles, and we're left with a conclusion that hits hard. The journey wasn't easy, but the lesson learned was vital. What did you think about Hit Man? Did you catch the foreshadowing in the early scenes? Let me know in the comments. Don't forget to like and subscribe for more deep dives on The Daily Binge!` },
    ],
    productionIndicators: [
      { timestamp: "00:00", type: "pacing", label: "Hook Montage Cut Rate", note: "Fast cuts on the movie's most intense frames — nothing held longer than 0.8s." },
      { timestamp: "01:00", type: "audio", label: "Original Dialogue Under VO", note: "Duck source audio -8dB under narration, let key lines peek through." },
      { timestamp: "03:00", type: "pacing", label: "Rising-Action Montage", note: "Match cut rhythm to the film's own escalation — tighten as the beat progresses." },
      { timestamp: "06:00", type: "sfx", label: "Reveal Sting", note: "Layer a riser or stinger under the twist reveal, cut to silence right before the line lands." },
    ],
    metadata: {
      canvaPrompts: [`Dramatic cinematic poster style, split screen showing [Protagonist Face] on one side and [Key Symbol/Weapon/Monster] on the other, high contrast, vibrant colors, title in bold modern font, 4k resolution, youtube thumbnail aesthetic.`],
      titleVariations: [
        `Hit Man RECAP: Every Twist Explained`,
        `Hit Man in 10 Minutes (No Spoilers Held Back)`,
        `You Won't Believe How Hit Man Ends`,
        `Hit Man: The Recap You Need Before The Sequel`,
      ],
    },
    workflow: { estimatedHours: 7, hoursLogged: 0 },
    assetVault: [{ label: "Raw Source File", path: "D:/Kratos/Raw/HitMan/source_1080p.mp4" }],
  },
  {
    id: "a-quiet-place-day-one",
    title: `A Quiet Place: Day One`,
    genre: "Horror/Sci-Fi",
    runtime: "9:00",
    status: "editing",
    synopsis: "Recap script drafted from The Daily Binge library template — customize the bracketed beats after watching.",
    gradient: ["#1A1408", "#3D2C0E"],
    accent: COLORS.violet,
    script: [
      { timestamp: "00:00", beat: "Intro & The Hook", text: `High-energy clips of the movie's most intense moments, character close-ups, and the title logo. In a world where [Core Concept], one person is about to make a decision that changes everything. This is the story of A Quiet Place: Day One, a movie that keeps you on the edge of your seat from the very first frame. If you love stories about [Theme], then you’re in for a wild ride.` },
      { timestamp: "01:00", beat: "The Setup & Act 1", text: `Introduction of the protagonist in their daily life, the inciting incident, and the initial shift in tone. We begin with [Protagonist Name], who is just trying to live their life when suddenly [The Inciting Incident]. Everything they thought they knew is challenged when [Conflict triggers]. They realize that the world isn't what it seems, and the stakes are much higher than they anticipated.` },
      { timestamp: "03:00", beat: "The Conflict & Rising Action", text: `Montage of struggles, training, or investigation. Use fast cuts to match the intensity of the movie scenes. As the plot thickens, [Protagonist] must team up with [Supporting Characters] to face the antagonist, [Antagonist Name]. Every move they make is watched. The tension builds as they uncover a secret about [Key Plot Point]. It's a race against time, and every decision feels like a gamble.` },
      { timestamp: "06:00", beat: "The Climax & The Twist", text: `The main confrontation. Explosions, emotional dialogue, the "big reveal" scene. And just when you think you've figured it out, the movie throws a massive curveball. [The Big Twist/Reveal]! It turns out the true enemy was [Surprising Info]. Now, the showdown is unavoidable. [Protagonist] must make a choice: save themselves or save everyone else.` },
      { timestamp: "08:30", beat: "Conclusion & Outro", text: `Resolution clips, the character looking back at the journey, and the final scene. The dust finally settles, and we're left with a conclusion that hits hard. The journey wasn't easy, but the lesson learned was vital. What did you think about A Quiet Place: Day One? Did you catch the foreshadowing in the early scenes? Let me know in the comments. Don't forget to like and subscribe for more deep dives on The Daily Binge!` },
    ],
    productionIndicators: [
      { timestamp: "00:00", type: "pacing", label: "Hook Montage Cut Rate", note: "Fast cuts on the movie's most intense frames — nothing held longer than 0.8s." },
      { timestamp: "01:00", type: "audio", label: "Original Dialogue Under VO", note: "Duck source audio -8dB under narration, let key lines peek through." },
      { timestamp: "03:00", type: "pacing", label: "Rising-Action Montage", note: "Match cut rhythm to the film's own escalation — tighten as the beat progresses." },
      { timestamp: "06:00", type: "sfx", label: "Reveal Sting", note: "Layer a riser or stinger under the twist reveal, cut to silence right before the line lands." },
    ],
    metadata: {
      canvaPrompts: [`Dramatic cinematic poster style, split screen showing [Protagonist Face] on one side and [Key Symbol/Weapon/Monster] on the other, high contrast, vibrant colors, title in bold modern font, 4k resolution, youtube thumbnail aesthetic.`],
      titleVariations: [
        `A Quiet Place: Day One RECAP: Every Twist Explained`,
        `A Quiet Place: Day One in 10 Minutes (No Spoilers Held Back)`,
        `You Won't Believe How A Quiet Place: Day One Ends`,
        `A Quiet Place: Day One: The Recap You Need Before The Sequel`,
      ],
    },
    workflow: { estimatedHours: 7, hoursLogged: 0 },
    assetVault: [{ label: "Raw Source File", path: "D:/Kratos/Raw/AQuietPlaceDayOne/source_1080p.mp4" }],
  },
  {
    id: "twisters",
    title: `Twisters`,
    genre: "Action/Adventure",
    runtime: "9:00",
    status: "editing",
    synopsis: "Recap script drafted from The Daily Binge library template — customize the bracketed beats after watching.",
    gradient: ["#101820", "#1F3A3A"],
    accent: COLORS.violet,
    script: [
      { timestamp: "00:00", beat: "Intro & The Hook", text: `High-energy clips of the movie's most intense moments, character close-ups, and the title logo. In a world where [Core Concept], one person is about to make a decision that changes everything. This is the story of Twisters, a movie that keeps you on the edge of your seat from the very first frame. If you love stories about [Theme], then you’re in for a wild ride.` },
      { timestamp: "01:00", beat: "The Setup & Act 1", text: `Introduction of the protagonist in their daily life, the inciting incident, and the initial shift in tone. We begin with [Protagonist Name], who is just trying to live their life when suddenly [The Inciting Incident]. Everything they thought they knew is challenged when [Conflict triggers]. They realize that the world isn't what it seems, and the stakes are much higher than they anticipated.` },
      { timestamp: "03:00", beat: "The Conflict & Rising Action", text: `Montage of struggles, training, or investigation. Use fast cuts to match the intensity of the movie scenes. As the plot thickens, [Protagonist] must team up with [Supporting Characters] to face the antagonist, [Antagonist Name]. Every move they make is watched. The tension builds as they uncover a secret about [Key Plot Point]. It's a race against time, and every decision feels like a gamble.` },
      { timestamp: "06:00", beat: "The Climax & The Twist", text: `The main confrontation. Explosions, emotional dialogue, the "big reveal" scene. And just when you think you've figured it out, the movie throws a massive curveball. [The Big Twist/Reveal]! It turns out the true enemy was [Surprising Info]. Now, the showdown is unavoidable. [Protagonist] must make a choice: save themselves or save everyone else.` },
      { timestamp: "08:30", beat: "Conclusion & Outro", text: `Resolution clips, the character looking back at the journey, and the final scene. The dust finally settles, and we're left with a conclusion that hits hard. The journey wasn't easy, but the lesson learned was vital. What did you think about Twisters? Did you catch the foreshadowing in the early scenes? Let me know in the comments. Don't forget to like and subscribe for more deep dives on The Daily Binge!` },
    ],
    productionIndicators: [
      { timestamp: "00:00", type: "pacing", label: "Hook Montage Cut Rate", note: "Fast cuts on the movie's most intense frames — nothing held longer than 0.8s." },
      { timestamp: "01:00", type: "audio", label: "Original Dialogue Under VO", note: "Duck source audio -8dB under narration, let key lines peek through." },
      { timestamp: "03:00", type: "pacing", label: "Rising-Action Montage", note: "Match cut rhythm to the film's own escalation — tighten as the beat progresses." },
      { timestamp: "06:00", type: "sfx", label: "Reveal Sting", note: "Layer a riser or stinger under the twist reveal, cut to silence right before the line lands." },
    ],
    metadata: {
      canvaPrompts: [`Dramatic cinematic poster style, split screen showing [Protagonist Face] on one side and [Key Symbol/Weapon/Monster] on the other, high contrast, vibrant colors, title in bold modern font, 4k resolution, youtube thumbnail aesthetic.`],
      titleVariations: [
        `Twisters RECAP: Every Twist Explained`,
        `Twisters in 10 Minutes (No Spoilers Held Back)`,
        `You Won't Believe How Twisters Ends`,
        `Twisters: The Recap You Need Before The Sequel`,
      ],
    },
    workflow: { estimatedHours: 7, hoursLogged: 0 },
    assetVault: [{ label: "Raw Source File", path: "D:/Kratos/Raw/Twisters/source_1080p.mp4" }],
  },
];

const EDITING_SHORTCUTS = {
  capcut: [
    { keys: "S", action: "Split clip at playhead" },
    { keys: "Ctrl/Cmd + B", action: "Ripple delete gap" },
    { keys: "Shift + R", action: "Toggle ripple edit mode" },
    { keys: "Ctrl/Cmd + D", action: "Duplicate selected clip" },
    { keys: "Space", action: "Play / pause preview" },
    { keys: "Ctrl/Cmd + J", action: "Open speed ramp on selected clip" },
    { keys: "[ / ]", action: "Set trim in / out at playhead" },
    { keys: "Ctrl/Cmd + Shift + S", action: "Save project snapshot" },
  ],
  davinci: [
    { keys: "B", action: "Blade edit mode (cut clip)" },
    { keys: "A", action: "Selection / arrow tool" },
    { keys: "Ctrl/Cmd + Z", action: "Undo" },
    { keys: "Shift + Y", action: "Dynamic trim mode" },
    { keys: "Ctrl/Cmd + \\", action: "Add edit marker at playhead" },
    { keys: "Alt + S", action: "Add speed change" },
    { keys: "Ctrl/Cmd + 9", action: "Render Color page proxy" },
    { keys: "Shift + Space", action: "Jump to Fusion for a VFX beat" },
  ],
};

const STATUS_CONFIG = {
  "not-started": { label: "Not Started", color: "#75758C", icon: Circle },
  editing: { label: "Editing", color: "#8B5CF6", icon: Loader2 },
  finished: { label: "Finished", color: "#22D3EE", icon: CheckCircle2 },
};

/* ============================================================================
   HELPERS
   ============================================================================ */

function computeProgress(movie) {
  if (movie.status === "finished") return 100;
  if (movie.status === "not-started") return 0;
  const { estimatedHours, hoursLogged } = movie.workflow;
  if (!estimatedHours) return 0;
  return Math.min(100, Math.round((hoursLogged / estimatedHours) * 100));
}

/* ============================================================================
   GLOBAL STYLES
   ============================================================================ */

function GlobalStyles() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@400;600;700;800&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600&display=swap');

      .font-display { font-family: 'Bricolage Grotesque', sans-serif; }
      .font-body { font-family: 'Inter', sans-serif; }
      .font-mono { font-family: 'JetBrains Mono', monospace; }

      .kratos-scroll::-webkit-scrollbar { width: 6px; height: 6px; }
      .kratos-scroll::-webkit-scrollbar-track { background: transparent; }
      .kratos-scroll::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.12); border-radius: 999px; }
      .kratos-scroll::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.22); }

      @keyframes kratos-pulse {
        0%, 100% { opacity: 0.55; }
        50% { opacity: 1; }
      }
      .kratos-pulse { animation: kratos-pulse 1.8s ease-in-out infinite; }
    `}</style>
  );
}

/* ============================================================================
   SMALL SHARED COMPONENTS
   ============================================================================ */

function StatusBadge({ status, size = "sm" }) {
  const cfg = STATUS_CONFIG[status];
  const Icon = cfg.icon;
  const isEditing = status === "editing";
  const px = size === "lg" ? "px-3 py-1.5 text-xs" : "px-2.5 py-1 text-[11px]";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-mono uppercase tracking-wider ${px}`}
      style={{
        color: cfg.color,
        backgroundColor: `${cfg.color}1A`,
        border: `1px solid ${cfg.color}40`,
      }}
    >
      <Icon size={size === "lg" ? 13 : 11} className={isEditing ? "animate-spin" : ""} />
      {cfg.label}
    </span>
  );
}

function ProgressBar({ value, color }) {
  return (
    <div className="h-1.5 w-full rounded-full overflow-hidden" style={{ backgroundColor: "rgba(255,255,255,0.08)" }}>
      <motion.div
        className="h-full rounded-full"
        style={{ background: `linear-gradient(90deg, ${color}, ${COLORS.cyan})` }}
        initial={{ width: 0 }}
        animate={{ width: `${value}%` }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      />
    </div>
  );
}

function CopyButton({ text }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={() => {
        navigator.clipboard?.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 1400);
      }}
      className="shrink-0 rounded-md p-1.5 transition-colors"
      style={{
        color: copied ? COLORS.cyan : COLORS.textMuted,
        backgroundColor: "rgba(255,255,255,0.04)",
      }}
      aria-label="Copy to clipboard"
    >
      {copied ? <Check size={13} /> : <Copy size={13} />}
    </button>
  );
}

function ClipPanel({ children, className = "", style = {}, corner = 18 }) {
  return (
    <div
      className={className}
      style={{
        clipPath: `polygon(0 0, 100% 0, 100% calc(100% - ${corner}px), calc(100% - ${corner}px) 100%, 0 100%)`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/* ============================================================================
   SIDEBAR
   ============================================================================ */

function Sidebar({ view, setView, stats }) {
  const navItems = [
    { key: "library", label: "Library", icon: LayoutGrid },
    { key: "tools", label: "Editing Tools", icon: Scissors },
    { key: "vault", label: "Asset Vault", icon: FolderOpen },
  ];

  return (
    <aside
      className="hidden md:flex w-60 shrink-0 flex-col justify-between border-r relative"
      style={{ backgroundColor: COLORS.surface, borderColor: COLORS.border }}
    >
      {/* decorative timecode ruler */}
      <div className="absolute left-0 top-0 bottom-0 w-6 flex flex-col justify-between py-8 opacity-[0.18] pointer-events-none">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="flex items-center gap-1">
            <div className="h-px w-2" style={{ backgroundColor: COLORS.textMuted }} />
            <span className="font-mono text-[8px]" style={{ color: COLORS.textMuted }}>
              {String(i).padStart(2, "0")}
            </span>
          </div>
        ))}
      </div>

      <div className="pl-8 pr-5 pt-8">
        <div className="flex items-center gap-2">
          <div
            className="flex h-8 w-8 items-center justify-center rounded-md"
            style={{ background: `linear-gradient(135deg, ${COLORS.violet}, ${COLORS.cyan})` }}
          >
            <Film size={16} color="#050507" />
          </div>
          <div>
            <div className="font-display text-lg font-extrabold leading-none tracking-tight text-white">KRATOS</div>
            <div className="font-mono text-[9px] uppercase tracking-[0.2em]" style={{ color: COLORS.textMuted }}>
              Production Hub
            </div>
          </div>
        </div>
        <div
          className="mt-3 font-mono text-[10px] uppercase tracking-[0.15em]"
          style={{ color: COLORS.violet }}
        >
          Every Frame. Full Power.
        </div>

        <nav className="mt-10 flex flex-col gap-1">
          {navItems.map((item) => {
            const active = view === item.key;
            const Icon = item.icon;
            return (
              <button
                key={item.key}
                onClick={() => setView(item.key)}
                className="relative flex items-center gap-3 rounded-md px-3 py-2.5 text-left transition-colors"
                style={{
                  backgroundColor: active ? "rgba(139,92,246,0.10)" : "transparent",
                  color: active ? "#fff" : COLORS.textMuted,
                }}
              >
                {active && (
                  <motion.div
                    layoutId="sidebar-active-bar"
                    className="absolute left-0 top-1 bottom-1 w-[3px] rounded-full"
                    style={{ background: `linear-gradient(180deg, ${COLORS.violet}, ${COLORS.cyan})` }}
                  />
                )}
                <Icon size={16} />
                <span className="font-body text-sm font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="pl-8 pr-5 pb-8">
        <div className="rounded-lg border p-3" style={{ borderColor: COLORS.border, backgroundColor: COLORS.surfaceRaised }}>
          <div className="font-mono text-[9px] uppercase tracking-widest mb-2" style={{ color: COLORS.textMuted }}>
            Library Status
          </div>
          <div className="flex flex-col gap-1.5">
            {[
              { label: "Finished", value: stats.finished, color: COLORS.cyan },
              { label: "Editing", value: stats.editing, color: COLORS.violet },
              { label: "Not Started", value: stats.notStarted, color: "#75758C" },
            ].map((row) => (
              <div key={row.label} className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 font-body text-xs" style={{ color: COLORS.textMuted }}>
                  <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: row.color }} />
                  {row.label}
                </span>
                <span className="font-mono text-xs text-white">{row.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}

/* ============================================================================
   MOVIE CARD + LIBRARY VIEW
   ============================================================================ */

const gridVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.96 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } },
};

function MoviePoster({ movie }) {
  const initial = movie.title.charAt(0);
  return (
    <div
      className="relative h-40 w-full overflow-hidden"
      style={{ backgroundImage: `linear-gradient(135deg, ${movie.gradient[0]}, ${movie.gradient[1]})` }}
    >
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "repeating-linear-gradient(115deg, rgba(255,255,255,0.5) 0px, rgba(255,255,255,0.5) 1px, transparent 1px, transparent 14px)",
        }}
      />
      <div className="absolute -bottom-4 -right-2 font-display text-8xl font-extrabold text-white/10 select-none">
        {initial}
      </div>
      <div className="absolute top-2.5 left-2.5 flex items-center gap-1 rounded bg-black/40 px-1.5 py-0.5 backdrop-blur-sm">
        <span className="h-1.5 w-1.5 rounded-full bg-red-500 kratos-pulse" />
        <span className="font-mono text-[9px] text-white/80">REC 00:00:00</span>
      </div>
      <div className="absolute bottom-2.5 right-2.5 flex items-center gap-1 rounded bg-black/40 px-1.5 py-0.5 backdrop-blur-sm">
        <Clock size={10} color="#fff" />
        <span className="font-mono text-[10px] text-white/90">{movie.runtime}</span>
      </div>
    </div>
  );
}

function MovieCard({ movie, onOpen }) {
  const progress = computeProgress(movie);
  return (
    <motion.div variants={cardVariants} whileHover={{ y: -4 }} className="group cursor-pointer" onClick={() => onOpen(movie.id)}>
      <ClipPanel
        corner={16}
        className="border transition-shadow duration-300"
        style={{
          backgroundColor: COLORS.surfaceRaised,
          borderColor: COLORS.border,
          boxShadow: "0 0 0 rgba(0,0,0,0)",
        }}
      >
        <MoviePoster movie={movie} />
        <div className="p-4">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-display text-[15px] font-bold leading-tight text-white">{movie.title}</h3>
          </div>
          <p className="mt-1 font-body text-xs" style={{ color: COLORS.textMuted }}>
            {movie.genre}
          </p>

          <div className="mt-3">
            <StatusBadge status={movie.status} />
          </div>

          <div className="mt-3.5">
            <div className="mb-1.5 flex items-center justify-between font-mono text-[10px]" style={{ color: COLORS.textMuted }}>
              <span>PROGRESS</span>
              <span>{progress}%</span>
            </div>
            <ProgressBar value={progress} color={movie.accent} />
          </div>
        </div>
      </ClipPanel>
    </motion.div>
  );
}

function LibraryView({ movies, onOpen }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");

  const filtered = useMemo(() => {
    return movies.filter((m) => {
      const matchesFilter = filter === "all" || m.status === filter;
      const matchesQuery = m.title.toLowerCase().includes(query.toLowerCase());
      return matchesFilter && matchesQuery;
    });
  }, [movies, query, filter]);

  const filters = [
    { key: "all", label: "All" },
    { key: "not-started", label: "Not Started" },
    { key: "editing", label: "Editing" },
    { key: "finished", label: "Finished" },
  ];

  return (
    <div className="px-6 py-8 md:px-10 md:py-10">
      <div className="flex flex-col gap-1">
        <h1 className="font-display text-2xl font-extrabold text-white">Movie Library</h1>
        <p className="font-body text-sm" style={{ color: COLORS.textMuted }}>
          {movies.length} titles in the pipeline · {movies.filter((m) => m.status === "finished").length} shipped
        </p>
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className="rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wide transition-colors"
              style={{
                backgroundColor: filter === f.key ? "rgba(139,92,246,0.16)" : "transparent",
                color: filter === f.key ? "#fff" : COLORS.textMuted,
                border: `1px solid ${filter === f.key ? "rgba(139,92,246,0.4)" : COLORS.border}`,
              }}
            >
              {f.label}
            </button>
          ))}
        </div>
        <div
          className="flex items-center gap-2 rounded-md border px-3 py-2 sm:w-64"
          style={{ borderColor: COLORS.border, backgroundColor: COLORS.surface }}
        >
          <Search size={14} color={COLORS.textMuted} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search titles..."
            className="w-full bg-transparent font-body text-sm text-white placeholder:text-[#4A4A5C] focus:outline-none"
          />
        </div>
      </div>

      <motion.div
        variants={gridVariants}
        initial="hidden"
        animate="show"
        className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      >
        {filtered.map((movie) => (
          <MovieCard key={movie.id} movie={movie} onOpen={onOpen} />
        ))}
      </motion.div>

      {filtered.length === 0 && (
        <div className="mt-16 flex flex-col items-center gap-2 text-center">
          <Film size={28} color={COLORS.textMuted} />
          <p className="font-body text-sm" style={{ color: COLORS.textMuted }}>
            No titles match that search.
          </p>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   MOVIE DETAIL VIEW — Script, Production Indicators, Metadata, Workflow, Vault
   ============================================================================ */

function ScriptViewer({ script }) {
  if (!script || script.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed py-14" style={{ borderColor: COLORS.border }}>
        <Type size={20} color={COLORS.textMuted} />
        <p className="font-body text-sm" style={{ color: COLORS.textMuted }}>
          No script drafted yet.
        </p>
      </div>
    );
  }
  return (
    <div className="flex flex-col gap-5">
      {script.map((beat, i) => (
        <div key={i} className="flex gap-4">
          <div className="flex w-16 shrink-0 flex-col items-start pt-0.5">
            <span
              className="rounded px-1.5 py-0.5 font-mono text-[11px]"
              style={{ color: COLORS.cyan, backgroundColor: "rgba(34,211,238,0.1)" }}
            >
              {beat.timestamp}
            </span>
          </div>
          <div className="flex-1 border-l pl-4" style={{ borderColor: COLORS.border }}>
            <div className="font-mono text-[10px] uppercase tracking-widest" style={{ color: COLORS.violet }}>
              {beat.beat}
            </div>
            <p className="mt-1 font-body text-sm leading-relaxed text-[#D4D4DE]">{beat.text}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

const INDICATOR_ICONS = { audio: Volume2, sfx: Zap, pacing: Gauge };
const INDICATOR_COLORS = { audio: COLORS.cyan, sfx: "#F59E0B", pacing: COLORS.violet };

function ProductionIndicators({ indicators }) {
  if (!indicators || indicators.length === 0) {
    return (
      <p className="font-body text-xs" style={{ color: COLORS.textMuted }}>
        No production markers logged yet.
      </p>
    );
  }
  return (
    <div className="flex flex-col gap-2.5">
      {indicators.map((ind, i) => {
        const Icon = INDICATOR_ICONS[ind.type];
        const color = INDICATOR_COLORS[ind.type];
        return (
          <div
            key={i}
            className="flex gap-3 rounded-md border-l-2 py-2 pl-3 pr-2"
            style={{ borderColor: color, backgroundColor: "rgba(255,255,255,0.02)" }}
          >
            <Icon size={14} color={color} className="mt-0.5 shrink-0" />
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px]" style={{ color }}>
                  {ind.timestamp}
                </span>
                <span className="font-body text-xs font-semibold text-white">{ind.label}</span>
              </div>
              <p className="mt-0.5 font-body text-xs" style={{ color: COLORS.textMuted }}>
                {ind.note}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function SectionCard({ title, icon: Icon, children }) {
  return (
    <div className="rounded-lg border p-4" style={{ borderColor: COLORS.border, backgroundColor: COLORS.surfaceRaised }}>
      <div className="mb-3 flex items-center gap-2">
        <Icon size={14} color={COLORS.violet} />
        <h3 className="font-mono text-[11px] uppercase tracking-widest text-white">{title}</h3>
      </div>
      {children}
    </div>
  );
}

function MetadataBox({ metadata }) {
  const hasContent = metadata.canvaPrompts.length > 0 || metadata.titleVariations.length > 0;
  return (
    <SectionCard title="Metadata Box" icon={ImageIcon}>
      {!hasContent ? (
        <p className="font-body text-xs" style={{ color: COLORS.textMuted }}>
          Add Canva prompts and title variations once the script is drafted.
        </p>
      ) : (
        <div className="flex flex-col gap-4">
          <div>
            <div className="mb-1.5 font-body text-[11px] font-semibold" style={{ color: COLORS.textMuted }}>
              Canva Thumbnail Prompts
            </div>
            <div className="flex flex-col gap-1.5">
              {metadata.canvaPrompts.map((p, i) => (
                <div key={i} className="flex items-start justify-between gap-2 rounded-md p-2" style={{ backgroundColor: "rgba(255,255,255,0.03)" }}>
                  <p className="font-body text-xs leading-relaxed text-[#D4D4DE]">{p}</p>
                  <CopyButton text={p} />
                </div>
              ))}
            </div>
          </div>
          <div>
            <div className="mb-1.5 font-body text-[11px] font-semibold" style={{ color: COLORS.textMuted }}>
              High-Attention Title Variations
            </div>
            <div className="flex flex-col gap-1.5">
              {metadata.titleVariations.map((t, i) => (
                <div key={i} className="flex items-center justify-between gap-2 rounded-md p-2" style={{ backgroundColor: "rgba(255,255,255,0.03)" }}>
                  <p className="font-body text-xs text-[#D4D4DE]">{t}</p>
                  <CopyButton text={t} />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </SectionCard>
  );
}

function WorkflowTracker({ movie, onUpdateStatus, onUpdateHours, onOpenTools }) {
  const progress = computeProgress(movie);
  return (
    <SectionCard title="Workflow Tracker" icon={Gauge}>
      <div className="flex gap-1.5">
        {Object.entries(STATUS_CONFIG).map(([key, cfg]) => (
          <button
            key={key}
            onClick={() => onUpdateStatus(movie.id, key)}
            className="flex-1 rounded-md py-1.5 font-mono text-[10px] uppercase tracking-wide transition-colors"
            style={{
              color: movie.status === key ? "#fff" : COLORS.textMuted,
              backgroundColor: movie.status === key ? `${cfg.color}26` : "rgba(255,255,255,0.03)",
              border: `1px solid ${movie.status === key ? cfg.color : COLORS.border}`,
            }}
          >
            {cfg.label}
          </button>
        ))}
      </div>

      <div className="mt-4">
        <div className="mb-1.5 flex items-center justify-between font-mono text-[10px]" style={{ color: COLORS.textMuted }}>
          <span>PROGRESS</span>
          <span>{progress}%</span>
        </div>
        <ProgressBar value={progress} color={movie.accent} />
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div>
          <label className="font-mono text-[9px] uppercase tracking-widest" style={{ color: COLORS.textMuted }}>
            Est. Hours
          </label>
          <input
            type="number"
            min={0}
            value={movie.workflow.estimatedHours}
            onChange={(e) => onUpdateHours(movie.id, "estimatedHours", Number(e.target.value))}
            className="mt-1 w-full rounded-md border px-2 py-1.5 font-mono text-sm text-white focus:outline-none"
            style={{ borderColor: COLORS.border, backgroundColor: "rgba(255,255,255,0.03)" }}
          />
        </div>
        <div>
          <label className="font-mono text-[9px] uppercase tracking-widest" style={{ color: COLORS.textMuted }}>
            Hours Logged
          </label>
          <input
            type="number"
            min={0}
            value={movie.workflow.hoursLogged}
            onChange={(e) => onUpdateHours(movie.id, "hoursLogged", Number(e.target.value))}
            className="mt-1 w-full rounded-md border px-2 py-1.5 font-mono text-sm text-white focus:outline-none"
            style={{ borderColor: COLORS.border, backgroundColor: "rgba(255,255,255,0.03)" }}
          />
        </div>
      </div>

      <button
        onClick={onOpenTools}
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-md border py-2 font-body text-xs font-medium transition-colors"
        style={{ borderColor: COLORS.border, color: COLORS.textMuted }}
      >
        <Scissors size={12} />
        Editing Efficiency Tools
      </button>
    </SectionCard>
  );
}

function AssetVault({ movie, onAddPath }) {
  const [label, setLabel] = useState("");
  const [path, setPath] = useState("");

  const submit = () => {
    if (!label.trim() || !path.trim()) return;
    onAddPath(movie.id, label.trim(), path.trim());
    setLabel("");
    setPath("");
  };

  return (
    <SectionCard title="Asset Vault" icon={FolderOpen}>
      {movie.assetVault.length === 0 ? (
        <p className="mb-3 font-body text-xs" style={{ color: COLORS.textMuted }}>
          No raw clip directories tracked yet.
        </p>
      ) : (
        <div className="mb-3 flex flex-col gap-1.5">
          {movie.assetVault.map((asset, i) => (
            <div key={i} className="flex items-center justify-between gap-2 rounded-md p-2" style={{ backgroundColor: "rgba(255,255,255,0.03)" }}>
              <div className="min-w-0">
                <div className="font-body text-[11px] font-semibold text-white">{asset.label}</div>
                <div className="truncate font-mono text-[11px]" style={{ color: COLORS.textMuted }}>
                  {asset.path}
                </div>
              </div>
              <CopyButton text={asset.path} />
            </div>
          ))}
        </div>
      )}

      <div className="flex flex-col gap-2 border-t pt-3" style={{ borderColor: COLORS.border }}>
        <input
          value={label}
          onChange={(e) => setLabel(e.target.value)}
          placeholder="Label (e.g. Raw Source File)"
          className="w-full rounded-md border px-2 py-1.5 font-body text-xs text-white placeholder:text-[#4A4A5C] focus:outline-none"
          style={{ borderColor: COLORS.border, backgroundColor: "rgba(255,255,255,0.03)" }}
        />
        <div className="flex gap-2">
          <input
            value={path}
            onChange={(e) => setPath(e.target.value)}
            placeholder="D:/Kratos/Raw/..."
            className="w-full rounded-md border px-2 py-1.5 font-mono text-xs text-white placeholder:text-[#4A4A5C] focus:outline-none"
            style={{ borderColor: COLORS.border, backgroundColor: "rgba(255,255,255,0.03)" }}
          />
          <button
            onClick={submit}
            className="shrink-0 rounded-md px-3 transition-opacity hover:opacity-90"
            style={{ background: `linear-gradient(135deg, ${COLORS.violet}, ${COLORS.cyan})` }}
          >
            <Plus size={14} color="#050507" />
          </button>
        </div>
      </div>
    </SectionCard>
  );
}

function MovieDetailView({ movie, onClose, onUpdateStatus, onUpdateHours, onAddPath, onOpenTools }) {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto kratos-scroll py-6 px-4 md:py-10"
      style={{ backgroundColor: "rgba(3,3,6,0.86)", backdropFilter: "blur(6px)" }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, y: 32, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.98 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-6xl rounded-xl border"
        style={{ backgroundColor: COLORS.surface, borderColor: COLORS.borderStrong }}
      >
        {/* Header */}
        <div
          className="flex flex-col gap-4 border-b p-6 sm:flex-row sm:items-center sm:justify-between"
          style={{ borderColor: COLORS.border, backgroundImage: `linear-gradient(120deg, ${movie.gradient[0]}55, transparent)` }}
        >
          <div>
            <button
              onClick={onClose}
              className="mb-3 flex items-center gap-1 font-mono text-[11px] uppercase tracking-wide transition-colors"
              style={{ color: COLORS.textMuted }}
            >
              <ChevronLeft size={13} /> Back to Library
            </button>
            <div className="flex items-center gap-3">
              <h2 className="font-display text-2xl font-extrabold text-white">{movie.title}</h2>
              <StatusBadge status={movie.status} size="lg" />
            </div>
            <p className="mt-1 font-body text-sm" style={{ color: COLORS.textMuted }}>
              {movie.genre} · {movie.runtime} target runtime
            </p>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={ANALYTICS_URL}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-md px-4 py-2 font-body text-sm font-semibold text-[#050507] transition-opacity hover:opacity-90"
              style={{ background: `linear-gradient(135deg, ${COLORS.violet}, ${COLORS.cyan})` }}
            >
              Launch Analytics
              <ExternalLink size={14} />
            </a>
            <button
              onClick={onClose}
              className="rounded-md border p-2 transition-colors"
              style={{ borderColor: COLORS.border, color: COLORS.textMuted }}
              aria-label="Close"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="grid grid-cols-1 gap-6 p-6 lg:grid-cols-3">
          <div className="flex flex-col gap-6 lg:col-span-2">
            <SectionCard title="Recap Script" icon={Type}>
              <ScriptViewer script={movie.script} />
            </SectionCard>
            <SectionCard title="Production Indicators" icon={Zap}>
              <ProductionIndicators indicators={movie.productionIndicators} />
            </SectionCard>
          </div>
          <div className="flex flex-col gap-6">
            <WorkflowTracker movie={movie} onUpdateStatus={onUpdateStatus} onUpdateHours={onUpdateHours} onOpenTools={onOpenTools} />
            <MetadataBox metadata={movie.metadata} />
            <AssetVault movie={movie} onAddPath={onAddPath} />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ============================================================================
   EDITING TOOLS VIEW
   ============================================================================ */

function ShortcutList({ title, items, accent }) {
  return (
    <div className="rounded-lg border p-5" style={{ borderColor: COLORS.border, backgroundColor: COLORS.surfaceRaised }}>
      <h3 className="font-display text-base font-bold text-white">{title}</h3>
      <div className="mt-4 flex flex-col gap-2.5">
        {items.map((item, i) => (
          <div key={i} className="flex items-center justify-between gap-3">
            <span className="font-body text-sm" style={{ color: "#D4D4DE" }}>
              {item.action}
            </span>
            <kbd
              className="shrink-0 rounded-md border px-2 py-1 font-mono text-[11px] whitespace-nowrap"
              style={{ borderColor: `${accent}40`, color: accent, backgroundColor: `${accent}14` }}
            >
              {item.keys}
            </kbd>
          </div>
        ))}
      </div>
    </div>
  );
}

function EditingToolsView() {
  return (
    <div className="px-6 py-8 md:px-10 md:py-10">
      <h1 className="font-display text-2xl font-extrabold text-white">Editing Efficiency Tools</h1>
      <p className="mt-1 font-body text-sm" style={{ color: COLORS.textMuted }}>
        Quick-reference shortcuts to keep cut speed high across both editors.
      </p>
      <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2">
        <ShortcutList title="CapCut Pro" items={EDITING_SHORTCUTS.capcut} accent={COLORS.violet} />
        <ShortcutList title="DaVinci Resolve" items={EDITING_SHORTCUTS.davinci} accent={COLORS.cyan} />
      </div>
    </div>
  );
}

/* ============================================================================
   GLOBAL ASSET VAULT VIEW
   ============================================================================ */

function GlobalVaultView({ movies }) {
  const withAssets = movies.filter((m) => m.assetVault.length > 0);
  return (
    <div className="px-6 py-8 md:px-10 md:py-10">
      <h1 className="font-display text-2xl font-extrabold text-white">Asset Vault</h1>
      <p className="mt-1 font-body text-sm" style={{ color: COLORS.textMuted }}>
        Every tracked raw-clip directory, grouped by title.
      </p>

      <div className="mt-8 flex flex-col gap-5">
        {withAssets.map((movie) => (
          <div key={movie.id} className="rounded-lg border p-5" style={{ borderColor: COLORS.border, backgroundColor: COLORS.surfaceRaised }}>
            <div className="mb-3 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: movie.accent }} />
              <h3 className="font-display text-sm font-bold text-white">{movie.title}</h3>
              <StatusBadge status={movie.status} />
            </div>
            <div className="flex flex-col gap-1.5">
              {movie.assetVault.map((asset, i) => (
                <div key={i} className="flex items-center justify-between gap-2 rounded-md p-2" style={{ backgroundColor: "rgba(255,255,255,0.03)" }}>
                  <div className="flex items-center gap-2 min-w-0">
                    <MapPin size={12} color={COLORS.textMuted} className="shrink-0" />
                    <span className="font-body text-[11px] font-semibold text-white shrink-0">{asset.label}</span>
                    <span className="truncate font-mono text-[11px]" style={{ color: COLORS.textMuted }}>
                      {asset.path}
                    </span>
                  </div>
                  <CopyButton text={asset.path} />
                </div>
              ))}
            </div>
          </div>
        ))}

        {withAssets.length === 0 && (
          <p className="font-body text-sm" style={{ color: COLORS.textMuted }}>
            No directories tracked yet.
          </p>
        )}
      </div>
    </div>
  );
}

/* ============================================================================
   ROOT APP
   ============================================================================ */

export default function App() {
  const [movies, setMovies] = useState(MOVIES);
  const [view, setView] = useState("library");
  const [selectedId, setSelectedId] = useState(null);

  const selectedMovie = movies.find((m) => m.id === selectedId) || null;

  const stats = useMemo(
    () => ({
      finished: movies.filter((m) => m.status === "finished").length,
      editing: movies.filter((m) => m.status === "editing").length,
      notStarted: movies.filter((m) => m.status === "not-started").length,
    }),
    [movies]
  );

  const updateStatus = (id, status) => {
    setMovies((prev) => prev.map((m) => (m.id === id ? { ...m, status } : m)));
  };

  const updateHours = (id, field, value) => {
    setMovies((prev) =>
      prev.map((m) => (m.id === id ? { ...m, workflow: { ...m.workflow, [field]: Math.max(0, value) } } : m))
    );
  };

  const addAssetPath = (id, label, path) => {
    setMovies((prev) =>
      prev.map((m) => (m.id === id ? { ...m, assetVault: [...m.assetVault, { label, path }] } : m))
    );
  };

  return (
    <div className="flex h-screen font-body" style={{ backgroundColor: COLORS.void, color: COLORS.textPrimary }}>
      <GlobalStyles />
      <Sidebar view={view} setView={setView} stats={stats} />

      <main className="flex-1 overflow-y-auto kratos-scroll">
        {view === "library" && (
          <LibraryView movies={movies} onOpen={(id) => setSelectedId(id)} />
        )}
        {view === "tools" && <EditingToolsView />}
        {view === "vault" && <GlobalVaultView movies={movies} />}
      </main>

      <AnimatePresence>
        {selectedMovie && (
          <MovieDetailView
            movie={selectedMovie}
            onClose={() => setSelectedId(null)}
            onUpdateStatus={updateStatus}
            onUpdateHours={updateHours}
            onAddPath={addAssetPath}
            onOpenTools={() => {
              setSelectedId(null);
              setView("tools");
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

### 🚀 [Try Live Demo → generataudioapi.vercel.app](https://generataudioapi.vercel.app/)

# 🎧 GeneratAudioApi

> **Algorithmic Focus Soundscape & Real-Time Web Audio Synthesizer**  
> 100% procedural audio synthesis built with React, TypeScript, and the Native Web Audio API — zero external MP3/WAV assets.

![CI Pipeline](https://github.com/TheFikside/GeneratAudioApi/actions/workflows/ci.yml/badge.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?logo=typescript)
![React](https://img.shields.io/badge/React-18+-61DAFB?logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?logo=tailwind-css)
![Vitest](https://img.shields.io/badge/Tested_with-Vitest-6E9F18?logo=vitest)

---

## ✨ Overview

**GeneratAudioApi** is a lightweight, client-side generative audio synthesizer designed to enhance deep focus, relaxation, and sleep quality. Instead of streaming static audio loops, every sound layer is synthesized mathematically in real time inside the browser using the **Web Audio API**.

### Key Features
- **Procedural Noise Generator:** Dynamically synthesizes **White**, **Pink** (Paul Kellet's refined filter), and **Brown** noise buffers using Digital Signal Processing (DSP) algorithms.
- **Stereo Binaural Beats:** Uses `StereoPannerNode` and dual sine oscillators to deliver subtle frequency differentials between left and right ears (`Delta 2.5Hz`, `Theta 7Hz`, `Alpha 10Hz`, `Beta 18Hz`).
- **Generative Pentatonic Ambient Pad:** Multi-oscillator warm synth chords that algorithmically glide across a C Major Pentatonic scale every 6 seconds.
- **Real-Time Frequency Visualizer:** 60 FPS HTML5 `<canvas>` spectrum analyzer driven directly by `AnalyserNode`.
- **Smart Pomodoro Focus Timer:** Integrated session timer (`15m`, `25m`, `45m`) with automatic master gain attenuation upon completion.
- **Master Dynamics Compressor:** Built-in `DynamicsCompressorNode` limiter to prevent audio clipping across layered channels.

---

## 🏗️ Audio Signal Architecture

```text
┌─────────────────────┐
│   NoiseGenerator    │──┐
│ (White/Pink/Brown)  │  │
└─────────────────────┘  │
┌─────────────────────┐  │   ┌──────────────┐   ┌─────────────────────┐   ┌──────────────┐   ┌──────────┐
│    BinauralSynth    │──┼──▶│  MasterGain  │──▶│ DynamicsCompressor  │──▶│ AnalyserNode │──▶│ Speakers │
│ (Left/Right Panner) │  │   └──────────────┘   └─────────────────────┘   └──────────────┘   └──────────┘
└─────────────────────┘  │
┌─────────────────────┐  │
│   AmbientPadSynth   │──┘
│ (Pentatonic Glide)  │
└─────────────────────┘
```

---

## 🛠️ Tech Stack

- **Frontend:** React, TypeScript, Vite
- **Styling & Icons:** Tailwind CSS v4, Lucide React
- **Audio Engine:** Native Web Audio API (`AudioContext`, `OscillatorNode`, `BiquadFilterNode`, `StereoPannerNode`, `DynamicsCompressorNode`, `AnalyserNode`)
- **Testing & CI:** Vitest, JSDOM, GitHub Actions

---

## 🚀 Getting Started

### Prerequisites
- Node.js `v18+` and `npm`

### Local Development
```bash
# 1. Clone the repository
git clone [https://github.com/TheFikside/GeneratAudioApi.git](https://github.com/TheFikside/GeneratAudioApi.git)
cd GeneratAudioApi

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

### Run Automated Tests & Build
```bash
# Run unit tests for DSP math & frequency utilities
npm test

# Verify TypeScript compilation and production bundle
npm run build
```

---

## 📂 Project Structure

```text
GeneratAudioApi/
├── .github/workflows/ci.yml   # Automated Lint, Test & Build pipeline
├── src/
│   ├── audio/                 # Pure TypeScript Web Audio API synthesizers
│   │   ├── AudioEngine.ts
│   │   ├── NoiseGenerator.ts
│   │   ├── BinauralSynth.ts
│   │   └── AmbientPadSynth.ts
│   ├── components/            # Modular React UI components
│   ├── data/                  # One-click mood presets
│   ├── utils/                 # MIDI-to-Hz & logarithmic gain math
│   └── tests/                 # Vitest unit test suites
```

---

## 📄 License

MIT License — feel free to explore, fork, and build upon this project.

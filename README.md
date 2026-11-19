# Portfolio — Hero Section (Garvit Singla Inspiration)

A faithful, modern reproduction of the hero section and navigation from [garvitsingla.in](https://www.garvitsingla.in/), built with clean semantic HTML5, modern Tailwind CSS, custom Google Fonts (`Gloria Hallelujah`, `JetBrains Mono`, `Inter`), and interactive JavaScript.

---

## ✨ Features Implemented

1. **Floating Pill-Shaped Glassmorphism Navbar**:
   - Navigation links (`home`, `work`, `craft`, `wins`, `writings`, `shelf`).
   - **Live Indian Standard Time (IST)** clock with pulsing emerald status circle (updates in real-time).
   - **Interactive Light / Dark Theme Switcher** with animated Sun / Moon slide toggle and `localStorage` persistence.

2. **Notebook / Engineer's Scrapbook Aesthetic**:
   - **Background Dot Grid**: Custom radial-gradient dot pattern for both light (`#fdfbf7`) and dark (`#0c0d12`) modes.
   - **Translucent Masking Tape**: Skeuomorphic tape elements with blurred highlights and natural tilt angles.
   - **Polaroid Profile Component**:
     - Vintage polaroid photo frame with tape and halftone dot screen overlay.
     - Handwritten `garvit` caption and bottom-left `✎ sketch` annotation.
     - Hover lift and tilt physics.
     - Click-to-replay trigger for the handwriting animation.

3. **Handwriting Typewriter & Real-Time Audio Synthesis**:
   - **Gloria Hallelujah** cursive typeface for the main greeting (`hey i am garvit singla`).
   - Organic yellow highlighter marker behind the name.
   - Hand-drawn SVG pencil scribble underline.
   - **Web Audio API Graphite Synthesizer**: Procedurally synthesizes realistic pencil scratch sounds during typing (zero external audio files required!).
   - **Audio Controls**: Replay button and Mute/Unmute toggle.

4. **Monospace Bio with Organic Highlighter Spans**:
   - Color-coded highlighter spans (`low-level systems`, `C/C++`, `Rust`, `graphics`, `network protocols`, `memory management`, `from the metal up`).
   - Interactive hover zoom effects.

5. **Handwritten Socials Pills**:
   - Handwritten label `✎ socials ➔`.
   - Naturally tilted pill buttons for GitHub, LinkedIn, Twitter, and Gmail with hand-drawn SVG vector icons.

6. **Left Floating Doodles (Desktop)**:
   - Floating Brain doodle sticker (`animate-float-1`).
   - Floating Open Book sticker with `↗ my shelf ↗` badge (`animate-float-2`).
   - Floating Chess Knight doodle sticker (`animate-float-3`).

7. **Right Motivational Gallery Wall (Desktop)**:
   - Tilted polaroids pinned with masking tape:
     - *"Go The Extra Mile"*
     - *"Do It Badly But Do It"*
     - *"1972 Andes Flight Survival"*
     - *"Possibility of a Dream"*
   - Interactive click-to-view modal with full-size artwork and story context.

---

## 🚀 How to Run Locally

Since this is built with zero-dependency modern standards, you can run it immediately with Python:

```bash
# In this directory:
python3 -m http.server 3000
```

Then open `http://localhost:3000` in your web browser. Or simply open `index.html` directly in any modern browser!

---

## 🎨 How to Personalize for Yourself (Hardeep)

To change the name and links to your own:
1. Open `index.html` and replace:
   - `garvit singla` with `hardeep shetty`
   - Social links (`href="https://github.com/..."`, `https://linkedin.com/in/...`)
   - The photo in the polaroid container with your own photo
2. Open `app.js` and change `const fullText = "garvit singla";` to your name if you want the typewriter animation to type your name.

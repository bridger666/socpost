# Socpost - Automated Social Media Animation Generator

*A pipeline for generating high-quality MP4 and GIF animations for social media using HTML, CSS, Javascript, and Headless Browsers.*

---

## 🇮🇩 Bahasa Indonesia

Repositori ini berisi *blueprint* dan otomasi untuk membuat aset video dan animasi media sosial secara terprogram menggunakan pendekatan pengembangan web (HTML/CSS/JS). Alih-alih merender animasi secara manual lewat *software editing* video, kita memanfaatkan kekuatan *browser* (Puppeteer / Playwright) dan FFmpeg untuk merekam elemen web menjadi format MP4 beresolusi tinggi.

### Prasyarat (Prerequisites)
Pastikan komputer/server Anda sudah terinstal:
1. **Node.js** (v16 atau lebih baru)
2. **FFmpeg**:
   - Mac: `brew install ffmpeg`
   - Linux: `sudo apt install ffmpeg`
3. **Perekam Layar Otomatis** (Puppeteer atau Playwright):
   - Puppeteer: `npm install puppeteer`
   - Playwright: `npm install playwright`

### Cara Kerja dengan IDE / AI Assistant
Jika Anda menggunakan IDE yang dilengkapi AI (seperti Antigravity), proses desain dan pembuatannya sangat efisien:
1. **Buat Animasi HTML**: Minta AI untuk mendesain animasi di `index.html`. Pastikan rasionya sesuai (misal 1080x1350 untuk Instagram Portrait, yang direpresentasikan dengan `width: 80vh; height: 100vh;` agar dinamis).
2. **Tinjau Animasi**: Jalankan *server* HTTP lokal sederhana (seperti `python3 -m http.server`) dan buka di *browser* Anda untuk memastikan transisi teks berjalan sempurna.
3. **Jalankan Skrip Perekam**: Skrip `record.js` menggunakan *Puppeteer* (atau *Playwright*) untuk memuat halaman lokal tersebut dan secara otomatis menangkap ratusan tangkapan layar (*screenshot*) secara berurutan.
4. **Jahit Menjadi Video**: Gunakan FFmpeg untuk menyatukan ribuan gambar tadi menjadi MP4 yang sangat mulus (60fps) dan GIF.

### Alternatif dengan Playwright
Di dalam `record.js` kita menggunakan Puppeteer. Jika Anda lebih menyukai ekosistem **Playwright**, Anda dapat mengganti kodenya menjadi seperti ini:
```javascript
const { chromium } = require('playwright');
// ...
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1080, height: 1350 } });
// ... (logika perulangan tangkapan layar)
```

### Panduan Eksekusi Lengkap (Step-by-step)
1. Buka Terminal, masuk ke folder repositori ini.
2. Jalankan server lokal:
   ```bash
   python3 -m http.server 8090
   ```
3. Di tab terminal baru, jalankan skrip perenderan:
   ```bash
   node record.js
   ```
   *(Skrip ini akan menghasilkan folder `frames/` berisi ratusan file `.jpg`)*
4. Ekspor ke MP4 menggunakan `ffmpeg`:
   ```bash
   ffmpeg -framerate 30 -i "frames/frame_%04d.jpg" -c:v libx264 -preset slow -crf 18 -pix_fmt yuv420p output.mp4
   ```
5. Ekspor ke GIF dengan palet warna optimal:
   ```bash
   ffmpeg -framerate 30 -i "frames/frame_%04d.jpg" -vf "split[s0][s1];[s0]palettegen[p];[s1][p]paletteuse" output.gif
   ```

---

## 🇬🇧 English

This repository contains the blueprint and automation pipeline for programmatically generating social media video assets using a web-development stack (HTML/CSS/JS). Rather than manually rendering animations using video editing software, we leverage headless browsers (Puppeteer / Playwright) and FFmpeg to record DOM elements directly into high-resolution MP4s.

### Prerequisites
Make sure your local machine/server has the following installed:
1. **Node.js** (v16 or newer)
2. **FFmpeg**:
   - Mac: `brew install ffmpeg`
   - Linux: `sudo apt install ffmpeg`
3. **Headless Browser Tools** (Puppeteer or Playwright):
   - Puppeteer: `npm install puppeteer`
   - Playwright: `npm install playwright`

### IDE / AI Assistant Workflow
If you are utilizing an AI-powered IDE (like Antigravity), orchestrating this is extremely streamlined:
1. **Generate the HTML Animation**: Prompt the AI to design your animation inside `index.html`. Ensure the aspect ratio is tailored to the platform (e.g., 1080x1350 for Instagram Portrait, which can be represented dynamically using `width: 80vh; height: 100vh;`).
2. **Review the Animation**: Run a simple local HTTP server (like `python3 -m http.server`) and open it in your browser to verify the choreography and timings.
3. **Run the Recording Script**: The `record.js` script uses *Puppeteer* (or *Playwright*) to load the local page and automatically capture hundreds of sequential screenshots.
4. **Stitch into Video**: Use FFmpeg to compile the sequence of images into a buttery-smooth (60fps) MP4 and GIF.

### Playwright Alternative
The provided `record.js` uses Puppeteer. If you prefer the **Playwright** ecosystem, you can swap the initialization logic to:
```javascript
const { chromium } = require('playwright');
// ...
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1080, height: 1350 } });
// ... (screenshot loop logic)
```

### Complete Execution Step-by-step
1. Open your Terminal and navigate to this repository.
2. Spin up a local server:
   ```bash
   python3 -m http.server 8090
   ```
3. In a new terminal tab, run the rendering script:
   ```bash
   node record.js
   ```
   *(This will generate a `frames/` folder populated with hundreds of `.jpg` files)*
4. Export to MP4 using `ffmpeg`:
   ```bash
   ffmpeg -framerate 30 -i "frames/frame_%04d.jpg" -c:v libx264 -preset slow -crf 18 -pix_fmt yuv420p output.mp4
   ```
5. Export to GIF with an optimized color palette:
   ```bash
   ffmpeg -framerate 30 -i "frames/frame_%04d.jpg" -vf "split[s0][s1];[s0]palettegen[p];[s1][p]paletteuse" output.gif
   ```
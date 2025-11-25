# 🎭 AI Meme Generator

Create memes in seconds with a lightweight React + Vite app that talks to the free Imgflip API. Pick a template, type your punchline, and download the finished meme without leaving the browser.

---

## 🧱 Tech Stack
- React 18 + Vite 5
- Vanilla CSS modules for styling (`App.css`, `MemeGenerator.css`, `MemeDisplay.css`)
- Native `fetch` calls to the Imgflip REST API

---

## 📁 Project Structure
```
meme-generator/
├── src/
│   ├── api/imgflip.js          # Handles API calls + credential checks
│   ├── components/
│   │   ├── MemeGenerator.jsx   # Form logic, template list, validation
│   │   └── MemeDisplay.jsx     # Renders image + download button
│   ├── App.jsx / App.css       # Page shell + global styles
│   ├── main.jsx                # React entry point
│   └── index.css               # Base styles + CSS variables
├── public/                     # (optional) static assets
├── vite.config.js              # Vite + React plugin config
├── package.json                # Scripts + dependencies
└── README.md
```

---

## ✅ Prerequisites
- Node.js **16+**
- npm (ships with Node) or yarn/pnpm if you prefer
- Free Imgflip account (used only for API username/password)

---

## ⚙️ Setup

1. **Clone**
   ```bash
   git clone https://github.com/ameliali/ai-development-workshop.git
   cd ai-development-workshop/meme-generator
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure Imgflip credentials**
   - Sign up (or log in) at https://imgflip.com/signup.
   - Create a `.env` file in the project root:
     ```
     VITE_IMGFLIP_USERNAME=your_username
     VITE_IMGFLIP_PASSWORD=your_password
     ```
   - Vite automatically exposes variables prefixed with `VITE_` to the browser. The helper in `src/api/imgflip.js` throws a descriptive error if these are missing or invalid.

4. **Start the dev server**
   ```bash
   npm run dev
   ```
   Vite prints a URL (default `http://localhost:5173`). Open it in your browser.

---

## 🧪 Usage (from a fresh clone)
1. Pick a meme template from the dropdown (Drake, Two Buttons, Distracted Boyfriend, etc.). Templates are hard-coded in `MemeGenerator.jsx`, but you can fetch additional ones via `getTemplates()` in `src/api/imgflip.js`.
2. Fill in Top Text and/or Bottom Text. Leaving both empty triggers validation.
3. Click **Generate Meme**.
4. When the preview appears, hit **Download Meme** to save the generated PNG locally.
5. Use **Clear** to reset the form and try another idea.

---

## 🛠 Available Scripts
- `npm run dev` – Launches the Vite dev server with hot reload.
- `npm run build` – Bundles the app for production (`dist/`).
- `npm run preview` – Serves the production build locally; useful before deploying.

---

## 📦 Production Build & Deploy
1. Ensure `.env` contains production-ready Imgflip credentials (or configure environment variables on your hosting provider).
2. Build optimized assets:
   ```bash
   npm run build
   ```
3. Deploy the `dist/` folder to any static host (Netlify, Vercel, S3, GitHub Pages + static server, etc.). No server-side runtime is required—credentials are embedded at build time, so treat them like any other client-side key.

---

## 🧰 Customization Tips
- **Add/remove templates**: edit the `templates` array inside `src/components/MemeGenerator.jsx`.
- **Fetch templates dynamically**: replace the hard-coded array with the exported `getTemplates()` helper to pull the latest list from Imgflip.
- **Styling**: tweak `src/App.css`, `src/components/MemeGenerator.css`, and `src/components/MemeDisplay.css`. All components use BEM-style class names to keep overrides tidy.
- **Error handling**: `generateMeme()` already surfaces credential errors. Extend it with retry logic, toast notifications, or rate-limit messaging as needed.

---

## 🐞 Troubleshooting
| Issue | Fix |
| --- | --- |
| `Imgflip API credentials required!` | Ensure `.env` exists and variables start with `VITE_`. Restart `npm run dev` after changes. |
| `Invalid Imgflip credentials` | Double-check username/password on https://imgflip.com/ai_meme. Credentials are case-sensitive. |
| Port already in use | Run `npm run dev -- --port 5174` to choose another port. |
| Failing fetch due to CORS/offline | Confirm you have internet access; the Imgflip API is public HTTPS only. |

---

## 👩‍💻 Recreate This Project From Scratch
If you want to rebuild it manually:
```bash
npm create vite@latest ai-meme-generator -- --template react
cd ai-meme-generator
npm install
# Copy the contents of src/ and public/ from this repo
```
Then follow the same `.env` + `npm run dev` steps above.

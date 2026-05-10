cat > /home/claude/job-agent-free/README.md << 'EOF'
# 🤖 Job Application Agent (Free Edition)

AI-powered job hunting assistant — **100% free, no credit card**.

| Feature | Powered by | Cost |
|---------|-----------|------|
| Resume tailoring | Google Gemini 1.5 Flash | Free |
| Cover letter | Google Gemini 1.5 Flash | Free |
| Remote job listings | Remotive API | Free, no key |
| Local job suggestions | Gemini AI | Free |

---

## Setup in 3 steps

### Step 1 — Get your FREE Gemini API key
1. Go to **https://aistudio.google.com/app/apikey**
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy it — no credit card, no billing needed

### Step 2 — Add the key to .env
```bash
cp .env.example .env
```
Open `.env` in VS Code and paste your key:
```
GEMINI_API_KEY=AIzaSy...your-key-here
PORT=3001
```

### Step 3 — Install and run
```bash
# Install everything
npm run install:all

# Terminal 1 — backend
npm run dev

# Terminal 2 — frontend
npm run dev:client
```

Open **http://localhost:5173** in your browser.

---

## Free tier limits (Gemini 1.5 Flash)

| Limit | Amount |
|-------|--------|
| Requests per minute | 15 |
| Tokens per day | 1,000,000 |
| Tokens per minute | 1,000,000 |

This is more than enough for personal job searching.

---

## Project structure

```
job-agent/
├── server.js              ← Express backend
├── package.json
├── .env                   ← Your Gemini API key (create from .env.example)
├── .env.example
└── client/
    ├── index.html
    ├── vite.config.js
    └── src/
        ├── App.jsx
        ├── api.js             ← /api/ai + /api/jobs
        ├── index.css
        └── components/
            ├── ProfileTab.jsx
            ├── SearchTab.jsx  ← Remotive + Gemini job search
            ├── TailorTab.jsx  ← Resume + Cover letter
            └── TrackerTab.jsx ← Kanban tracker
```

---

## Build for production

```bash
npm run build    # builds React into client/dist/
npm start        # serves everything on port 3001
```

---

## Deploy FREE on Render.com

1. Push code to GitHub (`.env` is in `.gitignore` — safe)
2. Go to **https://render.com** → New → Web Service
3. Connect your GitHub repo
4. Set in Render dashboard:
   - **Build Command:** `npm run build`
   - **Start Command:** `npm start`
   - **Environment Variable:** `GEMINI_API_KEY` = your key
5. Click Deploy — you get a free `*.onrender.com` URL

---

## Other free AI alternatives (if needed)

| Provider | Free tier | Get key |
|---------|-----------|---------|
| Google Gemini | ✅ 15 RPM, 1M TPD | aistudio.google.com |
| Groq | ✅ Fast Llama 3 | console.groq.com |
| Cohere | ✅ 1000 calls/month | cohere.com |
| Mistral | ✅ Limited free | console.mistral.ai |

---

## Troubleshooting

**"GEMINI_API_KEY not set"** → Make sure `.env` exists with your key

**"400 Bad Request from Gemini"** → Check your API key is correct

**Frontend can't reach backend** → Make sure both servers are running (5173 and 3001)

**No remote jobs found** → Remotive has mostly tech/remote jobs; for local Indian jobs, Gemini AI will suggest listings
EOF
echo "Done"
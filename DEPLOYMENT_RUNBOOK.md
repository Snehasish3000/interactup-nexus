# InteractUp Nexus — 3-Minute Setup & Public Deployment Runbook

## 1. Local Build & Strict Verification
```bash
cd interactup-nexus
npm install
npm run build
npm run preview
```

## 2. Push to Public GitHub Repository
Create an empty **Public** repository named `interactup-nexus` on GitHub (do not initialize with README/.gitignore), then run:
```bash
git init
git branch -M main
git add .
git commit -m "feat: InteractUp Nexus v2 Round 1 flagship submission (Team Datathonist)"
git remote add origin https://github.com/<YOUR_GITHUB_USERNAME>/interactup-nexus.git
git push -u origin main
```

## 3. Deploy Live to Vercel
1. Visit https://vercel.com and sign in with GitHub.
2. Click **Add New -> Project** and import `interactup-nexus`.
3. Verify Framework = `Vite`, Build Command = `npm run build`, Output Directory = `dist`.
4. Click **Deploy** and copy your live HTTPS URL.

## 4. Finalize & Submit Round 1 Word Document (.docx)
Open `Datathonist_InteractUp_Nexus_R1_Submission.docx` (or update `SUBMISSION_LINKS` in `scripts/generate_submission_docx.py` and run `python scripts/generate_submission_docx.py`), paste your 4 verified public URLs, verify every link opens cleanly in an Incognito tab, and upload on Unstop.

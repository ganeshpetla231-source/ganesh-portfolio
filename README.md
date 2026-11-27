# Ganesh Petla — Developer Portfolio

A responsive React and Vite portfolio for Ganesh Petla. Project links and public profile details were checked against GitHub and CareerEzi. Repository forks are labeled, and project descriptions are kept to details available in those sources.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Install and run locally

```powershell
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

## Build and preview

```powershell
npm run build
npm run preview
```

The production files are written to `dist/`.

## Contact form

The form validates its fields and submits them to FormSubmit for delivery to `ganeshpetla231@gmail.com`. FormSubmit receives the visitor's name, email, subject, and message. Its first-use activation may require confirming the recipient inbox; until the service accepts a submission, the form displays an error instead of a success message.

## Resume and profile assets

- `public/resume.pdf` is the downloadable one-page resume. Update it when profile details change; `public/resume.txt` keeps a plain-text copy of the listed details.
- `public/profile.webp` is the profile image from the public CareerEzi profile.
- `public/projects/aarogya-drishti-preview.jpg` is a screenshot from the public Aarogya Drishti repository.
- Certificate files were not included. Add them under `public/certificates/` before enabling certificate previews.

## Upload to GitHub

Create a new empty repository on GitHub, then run these commands from this project folder:

```powershell
git init
git add .
git commit -m "Build Ganesh Petla portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repository>.git
git push -u origin main
```

Replace the remote URL with the repository you created. If Git is already initialized, keep the existing repository setup and only add, commit, and push the portfolio files.

## Deploy with Vercel

1. Push the project to GitHub.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Keep the detected Vite settings: build command `npm run build`, output directory `dist`.
4. Choose **Deploy**. No environment variables are required for the portfolio.

Alternatively, install the Vercel CLI and run `vercel` from this folder, then `vercel --prod` for a production deployment.

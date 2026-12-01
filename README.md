# Aftab Ahmad Portfolio (React + Vite)

Pages: Home, About, Skills, Projects, Experience, Contact. Dark/light toggle in the navbar.

## Run
    npm install
    npm run dev

## Contact form (Web3Forms)
The access key is in `.env` (`VITE_WEB3FORMS_KEY`). Web3Forms access keys are meant to be public, so it is safe to commit `.env` with the project.
If you ever remove `.env`, add the same variable in Vercel: Project Settings > Environment Variables, then redeploy.

## Deploy
Push to GitHub, import in Vercel (Framework: Vite). `vercel.json` handles page refresh routing.

## Edit content
All text, links and projects are in `src/data/portfolio.js`.
Project screenshots live in `public/images/projects/` and are set with the `image:` field of each project.

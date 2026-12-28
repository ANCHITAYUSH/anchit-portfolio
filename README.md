# Anchit Ayush Guria - Portfolio

A responsive portfolio built with HTML5, CSS3, and vanilla JavaScript. No Node.js dependencies, bundler, API keys, or build step are required.

## Live portfolio

[Visit the live portfolio](https://anchit-portfolio.vercel.app/)

The production website is hosted on Vercel.

## Run locally (Windows)
1. Extract the ZIP and open the `anchit-quantum-portfolio` folder.
2. Open PowerShell or VS Code's terminal in that folder.
3. Run `py -m http.server 8080` (or `python -m http.server 8080`).
4. Open http://localhost:8080 in your browser.

You can also open index.html directly, although the local HTTP server is recommended for testing browser features such as clipboard copying.

## Files
- index.html: portfolio sections, project information and links.
- style.css: responsive layouts, colors and project illustrations.
- main.js: canvas particle sphere animation and contact interaction.
- resume.pdf: attached resume download.

## Customize and deploy
Edit index.html for personal details and project links, style.css for design, and main.js for animation. Replace resume.pdf with a newer resume when needed. Bug Hunter currently links to the GitHub profile because the exact repository URL was not supplied. Project artwork is illustrative, not screenshots.

### Vercel deployment

- Import the GitHub repository into Vercel.
- Framework preset: Other.
- Root directory: `./`.
- Build command: leave empty.
- Output directory: `.`.
- No environment variables or API keys are required.

Production: https://anchit-portfolio.vercel.app/

Push updates to the connected production branch to redeploy. Keep the resume and assets alongside `index.html`. Review the personal information in the resume before public deployment.

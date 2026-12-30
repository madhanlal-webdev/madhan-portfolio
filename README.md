# Madhan — Frontend Developer Portfolio

A responsive, dark-themed Angular portfolio starter for a Frontend Developer with 5 years of experience.

## Requirements
- Node.js 20.11+ (recommended)
- npm

## Run locally
1. Extract the project folder.
2. Open a terminal in this folder.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start Angular:
   ```bash
   npm start
   ```
5. Open the local URL shown in the terminal (usually http://localhost:4200).

## Production build
```bash
npm run build
```
The production output is generated in `dist/madhan-portfolio/browser`.

## Personalize before publishing
- Replace the profile-photo placeholder in `src/app/app.component.html` with your own image.
- Update the email address `your.email@example.com` in the contact section.
- Replace the LinkedIn and GitHub placeholder links with your actual profile URLs.
- Review the project descriptions and keep only details you are allowed to share publicly.
- Add real project screenshots only if you have permission to publish them.

## Project structure
- `src/app/app.component.ts` — portfolio content and data
- `src/app/app.component.html` — page sections and markup
- `src/styles.css` — responsive dark theme and layout
- `src/main.ts` — Angular bootstrap

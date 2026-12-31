# Portfolio website

This folder contains the static portfolio website for Mohammadreza Nadirkhanloo.

## Existing image folders

The website intentionally reuses the image folders already in the repository. Keep this folder at the repository root, alongside `EDR`, `Graph`, `kiosk`, `mav`, `pam`, `portal`, and `site`.

## Preview locally

Open `index.html` in a browser. If your browser restricts local image loading, run a simple local server from this folder:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Publish with GitHub Pages

After uploading this folder to the repository, configure GitHub Pages:
- Repository Settings → Pages
- Build and deployment → Deploy from a branch
- Branch: `main`
- Folder: `/ (root)` only works if the website files are in the repository root.

Because this website is in `portfolio-website/`, either move the website files to the repository root or use a GitHub Actions workflow to publish this folder. Do not select a folder option that does not appear in GitHub Pages settings.

## Before publishing

1. Replace `YOUR_EMAIL` in `index.html` and `project.html` with your professional contact email.
2. Review every screenshot for confidential customer names, internal URLs, IP addresses, tokens, personal data, and information you are not authorized to publish.
3. Review and correct project descriptions, technologies, and contribution details.
4. The company website project is currently labeled `Company Website`; update its description and stack if you want to share more details.

The site is static HTML, CSS, and JavaScript. No build tools or framework installation are required.

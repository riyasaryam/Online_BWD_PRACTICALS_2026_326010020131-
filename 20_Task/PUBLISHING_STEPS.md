# Steps to Upload and Publish the Website on a Web Server (Task 20)

This guide explains how to prepare, upload, and access the multi-page website (`20_Task/`) through a web browser.

## 1. Prepare the Website Files
Organize all files cleanly with `index.html` as the root entry point and relative paths for CSS, JavaScript, and images:

```text
20_Task/
├── index.html
├── about.html
├── projects.html
├── contact.html
├── publishing-guide.html
├── css/style.css
├── js/main.js
└── assets/
```

- Use lowercase filenames without spaces to avoid case-sensitivity issues on Linux web servers.
- Test locally using a browser or `python -m http.server 8000` and verify zero broken links or console errors.

## 2. Upload the Website to a Web Server

### Method A: GitHub Pages (Recommended for Students)
1. Commit and push the project folder to a GitHub repository (`git add .`, `git commit -m "Add Task 20 website"`, `git push`).
2. Go to the repository on GitHub → **Settings** → **Pages**.
3. Under **Build and deployment → Source**, select **Deploy from a branch**, pick `main` and `/` (root), then click **Save**.
4. Wait 1–2 minutes for GitHub Pages to publish the site with automatic HTTPS.

### Method B: Traditional Web Hosting (cPanel / FTP)
1. Register a domain name and obtain web hosting credentials (FTP host, username, password, port).
2. Connect using an FTP/SFTP client (e.g., **FileZilla**) or open cPanel **File Manager**.
3. Upload all contents of `20_Task/` into the server's public root directory (`public_html/` or `www/`).
4. Enable **SSL/TLS (HTTPS)** via Let's Encrypt in the hosting control panel.

### Method C: Netlify / Vercel
1. Sign in to [Netlify](https://www.netlify.com/) or [Vercel](https://vercel.com/).
2. Drag and drop the `20_Task` folder (or link the GitHub repository) for instant global CDN hosting with HTTPS.

## 3. Access the Website in a Web Browser
1. Open Chrome, Edge, Firefox, or Safari.
2. Enter the published URL (for example: `https://riyasaryam.github.io/Online_BWD_PRACTICALS_2026_326010020131-/20_Task/` or your custom domain `https://yourdomain.com`).
3. Your browser resolves the domain via DNS, requests `index.html` over HTTPS, and renders all linked pages (`about.html`, `projects.html`, `contact.html`, `publishing-guide.html`).

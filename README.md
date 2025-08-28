## Add Google Skill Boost badges

Create `certificates.json` in the project root with your badges:

```json
[
  {
    "title": "Google Cloud Essentials",
    "issuer": "Google Skill Boost",
    "image": "images/certificates/gcloud-essentials.png",
    "url": "https://www.cloudskillsboost.google/public_profiles/your_profile/badges/12345"
  }
]
```

Image can be a local path under `images/certificates/` or any HTTPS URL. Each item is rendered automatically in the Certificates section with a “View Badge” link.
<!-- Reverted custom project images section -->
# Portfolio Website

A modern, responsive, and accessible personal portfolio website. Built with vanilla HTML/CSS/JS.

## Features
- Responsive layout (mobile-first)
- Sticky navigation with active section highlight
- Smooth scrolling
- Dark/Light theme with persistence
- Projects grid and simple contact form (Netlify-ready)

## Getting Started
1. Open `index.html` in your browser.
2. Optional: Serve locally for better routing and caching.

### Quick local server (PowerShell)
```powershell
# Using Python 3
python -m http.server 5173
# then open http://localhost:5173
```

## Customize
- Update your name, bio, location, and experience in `index.html`.
- Replace placeholder images with your own assets.
- Update project cards (title, description, tags, links) in the `Projects` section.
- Add your social links in the footer.
- Tweak colors and spacing via CSS variables in `styles.css`.

## Deploy
- Static hosting options: GitHub Pages, Netlify, Vercel, Cloudflare Pages.
- Netlify form handling works out of the box for the contact form.

## License
MIT 
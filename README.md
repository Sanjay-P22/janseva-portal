<<<<<<< HEAD
# JanSeva — One-stop Government Services Guide

A responsive, static website that gives the public a single starting point for official Aadhaar, PAN, Voter ID and Ration Card services in India.

## Important scope and safety

This project is a **directory and guide**, not a government application-processing system. It redirects visitors to official government portals or authorised PAN service-provider portals. It does not collect, transmit, or store personal information, Aadhaar/PAN numbers, OTPs, passwords, document images, or payment details. Do not add forms that collect these details unless you have the required legal authority, security controls, and compliance review.

The website clearly states that it is independent and is not affiliated with any government department.

## Run locally

No Python, Node.js, database, API key, or build step is required.

1. Extract the ZIP.
2. Open `index.html` in a browser.

For a local web server (optional), run from this folder:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Deploy publicly with GitHub Pages

1. Sign in to GitHub and create a **public** repository, for example `janseva-portal`.
2. Upload the contents of this folder to the repository root. Make sure `index.html` is in the root (not nested inside another folder).
3. Open the repository **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then click **Save**.
6. Wait for GitHub Pages to publish. The public address will look like:
   `https://YOUR-USERNAME.github.io/janseva-portal/`
7. Open the URL in a private/incognito window or on a phone to test public access.

Every time you push updated files to the selected branch, GitHub Pages republishes the site.

## Official service destinations included

- Aadhaar: UIDAI / myAadhaar — https://www.uidai.gov.in/ and https://myaadhaar.uidai.gov.in/
- PAN: Income Tax Department — https://www.incometax.gov.in/ and official application guidance at https://www.incometaxindia.gov.in/en/tax-services/apply-for-pan
- Voter ID: Election Commission of India — https://voters.eci.gov.in/
- Ration Card: Karnataka Ahara portal — https://ahara.kar.nic.in/; other states/UTs — NFSA state food portals directory https://nfsa.gov.in/portal/State_Food_Portals

Government portal URLs and procedures can change. Verify each destination periodically before publishing updates.

## Project structure

```text
JanSeva_OneStop_Portal/
├── index.html
├── styles.css
├── script.js
├── README.md
└── .nojekyll
```
=======
# janseva-portal
One Stop Government Document Services Portal
>>>>>>> f03a11584e32773977f7f5a57fa0a335512802fa

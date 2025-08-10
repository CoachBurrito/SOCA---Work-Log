# Work Log — Simple Form

A single-page form that emails submissions to you.

## Easiest path (Formspree)
1. Go to https://formspree.io and create a free form.
2. Copy your **Form Endpoint** (looks like `https://formspree.io/f/xxxxxx`).
3. Open `config.js` and paste it as `FORMSPREE_ENDPOINT`.
4. Deploy the folder (GitHub Pages, Netlify, Vercel). Done.

## No service? Use mailto
- Leave `FORMSPREE_ENDPOINT` blank in `config.js` and set `EMAIL_TO`.
- When users click Send, it opens their email app with a pre-filled message.
  - Note: relies on users having a default mail app set; not guaranteed on every device.

## Fields
- Name, Date, Start, End, Category, Client/Case (optional), Location (optional), Notes

## Optional alternatives
- **Netlify Forms**: add `data-netlify="true"` to `<form>`, create a hidden `form-name` input, and enable notifications in Netlify.
- **Apps Script**: host a tiny Google Apps Script that emails you on `doPost` (advanced).


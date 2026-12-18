# PrimeCare Dental

Static implementation of the approved PrimeCare Stitch design.

## Run locally

For Windows, double-click `start-site.cmd`. It opens the homepage through a local HTTP server so all separate pages and assets resolve correctly.

Serve this folder with any static server, for example:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000/`.

## Notes

- `index.html` is the complete homepage.
- `about.html`, `services.html`, `doctors.html`, `stories.html`, `blog.html`, `contact.html` and `patient-portal.html` are separate navigable pages.
- Inner pages use `site.css` and `site.js` locally for a lighter, mobile-first shell.
- The appointment modal validates fields in the browser but intentionally does not claim to store or send an appointment. Wire its submit handler to `/api/appointments` (or the clinic's scheduling provider) before production.
- Address, phone, email, doctor names and reviews remain clearly marked sample content until verified business data is supplied.

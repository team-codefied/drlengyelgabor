drlengyelgabor.com - Hotel Trianon author website (static, no build step)

Pages (Hungarian):
  index.html      Home: hero + trailer + book intro + short author bio
  szerzo.html     About the author
  konyvek.html    Books (Hotel Trianon, buy button)
  kapcsolat.html  Contact form + author details + social icons
  adatvedelem.html  Privacy notice for the contact form (GDPR, Hungarian)

Shared files (assets/):
  style.css   all styling (colours from the book cover, Caladea font self-hosted, no Google Fonts)
  site.js     LINKS object: googlePlay, facebook, instagram, formEndpoint. Paste the URLs there;
              every buy button and social icon on all pages updates. Also runs the phone menu.
  trailer.mp4 + trailer-poster.jpg   video trailer (vertical 9:16, 720x1280)
  borito.jpg, szerzo.jpg, homlokzat.jpg, hatter-konferencia.jpg   images
  *-nagy-felbontas.jpg   high-res press downloads
  og-kep.jpg  social share image

Hosting: any static host (Cloudflare Pages, Netlify, Hostinger public_html). Upload the folder contents as is.
No cookies, no tracking. Header and footer are repeated in each HTML file;
change them in all four files if edited.

CONTACT FORM: static site, so the form needs a form service. Create a free form at
formspree.io (or any service accepting JSON POST with name, email, _subject, message),
set it to deliver to drlengyelgabor21@gmail.com, and paste its URL into LINKS.formEndpoint
in assets/site.js. Until then the form opens the visitor's e-mail program with the message
filled in, addressed to the author. Spam honeypot field: _gotcha.

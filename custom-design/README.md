# custom-design/

The **Custom PCB design** page (`/custom-design/`): the 6-step process and the request form.

Process: share your specs → we design it → fabrication by a partner → assembly (hand-soldered in-house for small batches, SMT by a partner for larger ones) → tested in-house → shipped to you.

## The form is not connected yet

Right now pressing **Send request** only shows a message. To make it send, pick one service and point the form at it, for example:

- **Formspree** or **Web3Forms**: add `action="..."` and `method="POST"` to the `<form id="reqForm">`, then remove the submit handler in `assets/js/main.js`. Simple, emails you each request. File uploads need a paid plan on most services.
- **Google Forms / Drive**: link out instead of using this form.
- **Vercel serverless function**: full control, more work.

File uploads are limited to 25 MB in the form text; the chosen service decides the real limit.

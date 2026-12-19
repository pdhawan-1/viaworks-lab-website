# custom-design/

The **Custom PCB design** page (`/custom-design/`): the 6-step process and the request form.

Process: share your specs → we design it → fabrication by a partner → assembly (hand-soldered in-house for small batches, SMT by a partner for larger ones) → tested in-house → shipped to you.

## How the form sends

Requests are emailed to you through **FormSubmit** (free, no account, supports attachments).

1. In `index.html`, replace `YOUR_EMAIL@example.com` in the form's `action` with your email.
2. Deploy, then send one test request. FormSubmit emails you an activation link; click it once.
3. Optional: FormSubmit then gives you a random alias string. Use it in place of your email in `action` so the address isn't visible in the page source.

Attachments are capped at 5 MB in total (checked in `assets/js/main.js`); for bigger files customers share a link.
After sending, visitors return to `/custom-design/?sent=1` and see a thank-you message.

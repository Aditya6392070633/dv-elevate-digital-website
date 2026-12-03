# Send mail on Vercel

1. Merge the files in this ZIP into your existing Vercel project root (the directory containing package.json). The patch targets the DV Elevate Digital project delivered with the site. If you have changed your package files independently, keep your changes and run `npm install nodemailer` in the project root instead of copying the two package files.
2. Sign in to Google as Deepak954807@gmail.com, enable 2-Step Verification and create an app password at https://myaccount.google.com/apppasswords.
3. In the Vercel project, go to Settings → Environment Variables. Add `GMAIL_APP_PASSWORD` for Production and enter the Google app password as its value. Keep this value in Vercel’s private settings.
4. Deploy the updated source. The deployment must include the root-level `api/send-mail.js` function. Uploading just the static `dist` files cannot run mail delivery.
5. On the deployed Contact page, prepare a brief and select Send mail. The website confirms when Gmail accepts the message. Replies go to the visitor’s email address.

For local testing of real delivery, use Vercel’s development server with the server-side variable configured privately. Vite’s static preview serves the interface only. For a test without sending real mail, run `node --test tests/send-mail.test.mjs`.

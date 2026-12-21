# Studyspace

A semester maths library with 41 practice questions, 153 slides and seven downloadable PDFs. The guest version runs locally. Email accounts and cloud saves require Netlify Identity and Functions.

## Try it privately

Install Node 24 and run `npm ci`, `npm run build`, then `npm test`. Open `dist/index.html` in a browser to preview as a guest. The tests use simulated sessions and storage. They do not create real accounts.

## Hosting later

Only deploy when the materials are ready to share. By default the lessons, slides and PDFs are accessible to anyone with the deployed URL. An account protects a student's saved progress. It does not protect the material itself. If the materials must stay private, set up access restrictions before deployment.

1. When ready, connect the private repository to a Netlify project and select the approved production branch. The build command, output folder and functions folder are in netlify.toml. Uploading the static output alone skips the backend.
2. Enable [Netlify Identity](https://docs.netlify.com/manage/security/secure-access-to-sites/identity/get-started/) on the project. Enable email confirmation and choose invitation-only or open registration. The first student can follow an invitation or sign up if allowed. Use the final site URL for confirmation and reset links.
3. Verify a sign-in and a password reset with a test account. Mark a question, bookmark a lesson and move to another slide. Wait for **Saved**. On a second browser, sign into the same account and check **Continue studying**. A different account should have independent progress.

## Where progress goes

- Guest marks, bookmarks and reading position stay in that browser for that site. The optional copy action can only see guest work on the same browser and site address. Theme and audio settings are device preferences.
- Netlify Identity handles email addresses, passwords and sessions. The app never sends passwords to the progress function.
- The Netlify Function uses the authenticated account ID and [Netlify Blobs](https://docs.netlify.com/build/data-and-storage/netlify-blobs/). Store `study-progress-v1` has one entry per account under `accounts/<id>`. Each records marks, bookmarks, lesson section and slide numbers. Site administrators with sufficient privileges can access this information. Removing an account also requires removing its corresponding blob to erase progress.
- The browser keeps pending changes under an account-specific key until sync succeeds. Wait for **Saved** before switching devices. Updates merge by field and the last successful write to the same field wins. Reopening or returning to the tab refreshes cloud data.
- No production secrets or student records belong in GitHub. The sample tests use fake users. Add new lessons to the validation bounds in sync.mjs as the syllabus grows.

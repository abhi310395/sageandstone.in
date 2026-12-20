# PRTG exit calculator waitlist

Sign-ups from `/prtg-exit-calculator` are saved as rows in a Google Sheet owned by
the Sage & Stone Google account, through a small Google Apps Script web app.
Nothing else stores them.

## One-time setup (about 5 minutes)

1. Open the Google Sheet **PRTG calculator waitlist** in Google Drive. Its first row
   already has the column names.
2. Choose **Extensions > Apps Script**. Delete what's in `Code.gs` and paste in the
   contents of [`Code.gs`](Code.gs) from this folder. Save.
3. Choose **Deploy > New deployment**, click the gear and pick **Web app**.
   - Description: `waitlist`
   - Execute as: **Me**
   - Who has access: **Anyone** (visitors aren't signed in to Google)
4. Click **Deploy**, then **Authorize access** and allow it with your Google account.
   Google may show "Google hasn't verified this app": choose **Advanced >
   Go to (project name)**, because the script is your own.
5. Copy the **Web app URL** (it ends in `/exec`).
6. Put it in `public/content.js` as `waitlistUrl: "https://script.google.com/macros/s/.../exec"`,
   commit and deploy.

Check it: open the `/exec` URL in a browser. It should say the waitlist is running.
Then sign up once on the page with your own email and look for the new row.

## If Extensions > Apps Script won't open

With more than one Google account signed in to Chrome, the Sheet's Apps Script link can fail.
Then make a standalone project at script.google.com (signed in as the Sheet's owner),
paste `Code.gs`, set `SHEET_ID` to the Sheet's id (the long part of its address), and
deploy it the same way. The live waitlist runs this way.

## Changing the script later

After editing `Code.gs`, use **Deploy > Manage deployments > Edit > Version: New
version > Deploy**. That keeps the same URL. A *new* deployment gets a new URL,
which would then need updating in `content.js`.

## What the script does

- Saves time, email, current tool, device count, renewal month, whether they'd share
  their device list, and the calculator numbers they saw.
- Ignores sign-ups that fill the hidden `website` field (spam bots).
- Stores everything as plain text, so a value starting with `=` can't run as a formula.

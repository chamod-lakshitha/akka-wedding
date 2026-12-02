# Connect wedding RSVPs to Google Sheets

The RSVP form sends each response to the Apps Script web app below. The script creates an `RSVPs` tab on its first submission and adds a timestamped row for every valid response.

## Deploy the sheet receiver

1. Create or open the Google Sheet where you want to collect replies.
2. In the sheet, choose **Extensions → Apps Script**. This makes the script run against that sheet.
3. Replace the starter code with [`Code.gs`](./Code.gs), then save.
4. Choose **Deploy → New deployment → Web app**.
5. Set **Execute as** to your Google account and **Who has access** to **Anyone** so guests can submit without signing in. Approve the requested Sheets access.
6. Deploy and copy the web app URL ending in `/exec`.

To update an existing receiver, replace its code with the latest `Code.gs`, save, then choose **Deploy → Manage deployments**, edit the current web app deployment, select a new version, and deploy. The existing `/exec` URL stays the same.

The web app must be public for wedding guests to submit without a Google login. The script validates and limits the submitted fields, uses a hidden bot-trap field, and stores guest text as literal cell values.

## Connect the invitation

For local development, create `.env.local` in the project root and add:

```text
VITE_RSVP_SHEET_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
```

Replace the sample URL with the `/exec` URL you copied, then restart `npm run dev`.

For the hosted site, add the same `VITE_RSVP_SHEET_URL` variable in the Vercel project’s environment variables and redeploy. The value is the public Apps Script web app URL, not the Sheet’s private URL.

The `RSVPs` tab records the submission time, personalized invitee name from the URL, guest name, fixed regretful-decline response, and optional note. The old guest-count column is kept blank to preserve compatibility with a sheet created using the earlier version of this script.

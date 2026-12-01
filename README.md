# Shani & Anuradha — Animated Wedding Invitation

A mobile-first React + Vite wedding invitation with a cinematic opening, animated transition, scrolling reveals, countdown, venue details, gallery placeholders and RSVP form.

## Couple and event details

- Bride: Shani Mapalagama
- Groom: Anuradha Chanaka
- Date: 22 April 2027
- Venue: Arangala Forest Lodge
- Visual direction: modern romantic, warm cinematic tones, vintage touches

## Run locally

1. Install Node.js (LTS).
2. Open this folder in VS Code.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the local URL printed by Vite (usually `http://localhost:5173`).

## Add the 15-second proposal video

Place the finished vertical MP4 video in the `public` folder and name it exactly:

`proposal-video.mp4`

The opening screen automatically attempts to play this clip full-screen, muted, and inline on phones. Guests can turn sound on using the sound control, skip the intro, or let it finish. When the clip ends, the opening screen performs a zoom-and-fade transition into the website homepage.

If the MP4 has not been added yet, the site shows a temporary animated storybook preview for 15 seconds. This is only a fallback; replace it with the final proposal video for the intended experience.

**Autoplay note:** Mobile browsers generally require autoplay video to start muted. The sound button allows guests to enable audio after playback begins.

## Before publishing

1. Replace `YOUR-EMAIL@example.com` in `src/main.jsx` with the couple's RSVP email address. The RSVP form opens the guest's email application with a pre-filled response; it does not save entries to a database.
2. Confirm and update the ceremony timings in the wedding-day timeline.
3. Replace the couple-photo placeholders with the final photographs.
4. Verify the exact Arangala Forest Lodge map pin and update the map URL if needed.
5. Put the final 15-second proposal MP4 in `public/proposal-video.mp4`.

## Build and deploy

Run `npm run build`. The deployable website is generated in `dist`. Deploy to Vercel or Netlify using build command `npm run build` and output folder `dist`.

## Project commands

- `npm run dev` — development server
- `npm run build` — production build
- `npm run preview` — preview production build

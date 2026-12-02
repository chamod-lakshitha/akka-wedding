# Shani & Anuradha — Animated Wedding Invitation

A mobile-first React + Vite wedding invitation styled as an elegant digital invitation: a delicate mandala cover, warm ivory and blush tones, rose-gold details, couple photos, countdown, venue information, gallery and RSVP form. Lenis handles smooth scrolling and Motion animates section reveals.

## Couple and event details

- Bride: Shani Mapalagama
- Groom: Anuradha Chanaka
- Date: 22 April 2027
- Venue: Arangala Forest Lodge
- Visual direction: soft ivory, blush and antique gold, with fine mandala linework and editorial serif typography

## Run locally

1. Install Node.js (LTS).
2. Open this folder in VS Code.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the local URL printed by Vite (usually `http://localhost:5173`).

## Add the wedding film and music

The supplied piano track is already installed. Add or replace media files in `public` using these exact names:

- `wedding-film.mp4` — vertical or landscape MP4 used in the featured film section on the invitation page.
- `wedding-music.mp3` — background music, started by the guest with the sound control. The supplied piano track is included here and loops automatically.

The featured film section shows a photo cover until the wedding film is added. Guests start the separate background music with the sound control. Browsers require a tap before audio can play.

## Before publishing

1. Replace `YOUR-EMAIL@example.com` in `src/main.jsx` with the couple's RSVP email address. The RSVP form opens the guest's email application with a pre-filled response; it does not save entries to a database.
2. Confirm and update the ceremony timings in the wedding-day timeline.
3. Replace the couple-photo placeholders with the final photographs.
4. Verify the exact Arangala Forest Lodge map pin and update the map URL if needed.
5. Add the final wedding film to `public/wedding-film.mp4`; replace `public/wedding-music.mp3` only if you want a different track.

## Build and deploy

Run `npm run build`. The deployable website is generated in `dist`. Deploy to Vercel or Netlify using build command `npm run build` and output folder `dist`.

## Project commands

- `npm run dev` — development server
- `npm run build` — production build
- `npm run preview` — preview production build

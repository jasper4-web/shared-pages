# Send to customer: the plan (AVRS field app)

Rough copy, 12/2 (bug sweep added 12/2 evening, see "Bug sweep 12/2"). Nothing is built yet. This file is for the laptop chat that builds it.

## What Anthony asked, what's wrong, what we build

- **He asked:** "is there any way for me to email or text the inspection portion of a job to a customer? When I add notes and pictures, I'd like to be able to send it to them directly." Then: "For some reason, the option says in person. It's probably just a user error."
- **Wrong today:** the only send is inside the checklist, after "Finish & make the report" (Text it to / Open the report / Copy link). The job's "Notes & photos" (where he put the fuel pump pictures) never reach the customer. Right under Notes & photos sits "Quote given in person", which he took for the send button.
- **We build:** a "Send to customer" button on the job. He picks any note, any single photo, any checklist item or the whole report, rewords it for the customer if he wants, sees exactly what they'll get, and sends it by text or email. He can send again later with other parts. His 🔒 notes never go.

## Agreed (don't reopen)

1. "Send to customer" button on the job; "Quote given in person" moves so it can't be mistaken for it.
2. He ticks any note, any single photo inside a note, any checklist item (grouped Now / Soon / Good), or the whole report. Select all / none.
3. He can reword the text for the customer (his own note stays as is) and add a line on top, then sees a preview of exactly what the customer gets.
4. Send by text (a link to a clean page with only what he picked), or photos straight into the text through the phone's share button (NOT proven from his home-screen app: test first, the link is the fallback), or by email when the customer has one on file.
5. He can send again later with other parts. Each send is its own link. A short "Sent" history on the job. His 🔒 private notes never go.

## The 7 screens he taps through

1. **The job:** a big "Send to customer" button right under Notes & photos. "Quote given in person" moves down, below Remind me / Customer card (same words), so it no longer sits under Notes & photos.
2. **Pick what to send:** his notes (each photo has its own tick), then the checklist items grouped Now / Soon / Good, then "The whole report". Select all / none at the top. A count at the bottom: "Next: 2 notes, 3 photos, 1 item".
3. **Your words for the customer:** a line on top (filled in, he can change it). Under each picked note or item, the text the customer will read, filled in from his note. Changing it here never changes his own note.
4. **Preview:** exactly what the customer gets, top to bottom.
5. **How to send:** Text a link (main) · Text with the photos (test first) · Email (only when there's an email on file).
6. **What the customer opens:** a clean page with his business name, the top line, only the parts he picked, and "Questions? Call or text Anthony".
7. **Sent on this job:** each send on one line (when, how, what) with "Open" and "Turn off".

## Build plan for the laptop session

Work in `~/Documents/SANO/field-app` on the laptop only. Test copy first (avrs-stage), live only after Jasper's go-live yes.

### Step 0. Backups
- `src/app.js.bak-<date>-send`, `src/worker.mjs.bak-<date>-send`, `src/app.css.bak-<date>-send` (date = the day of the build, e.g. 2026-12-03).

### Step 1. Server: what each send saves (`src/worker.mjs`)
- New store record per send: `send:<tok>` (tok = 24 random letters/digits, same rule as the report's `rep:` tokens).
  Holds: job id, customer id, first name, car, when, how (text / share / email), his top line, and a FROZEN copy of
  exactly what was picked: each part's customer words + its photo addresses (only photos that match `PHOTO_RE`),
  checklist items (name, Now/Soon/Good, measurement, the customer words, photos), and "whole report" = the report's
  token. Frozen, so a later edit or a deleted note never changes what the customer already got. `off: 0`.
- Per job list: `sends:<job id>` = the tokens, newest first (for the Sent history).
- Built from a whitelist: the server copies only the fields above. It never reads the checklist's 🔒 fields
  (`priv`, item `priv`), so a private note cannot reach the page even by mistake.
- Routes (all signed in except the customer page):
  - `POST /api/send` (job id, picked parts, words, top line, how) → saves, returns the link `/s/<tok>`.
    Checks every picked note id belongs to this job (reads the job's notes from the booking system) and every photo
    address came from that note. Limits: 30 parts, 24 photos, 600 characters per part, 200 for the top line.
  - `GET /api/sends?appt=<job id>` → the Sent history.
  - `POST /api/send/<tok>/off` → turns a link off (the page then says "This link isn't on any more. Ask Anthony for a new one.").
  - `GET /api/send/<tok>/photo/<n>` (signed in) → the photo's bytes from this app's own address, for the share button
    (the photo host has no CORS for the app; the app's CSP only allows `connect-src 'self'`).
  - `POST /api/send/<tok>/email` → the email (Step 4).


### Step 2. The customer's page (`src/worker.mjs`)
- `GET /s/<tok>` next to `/r/` in the router (~line 3321), through `secHeaders()` like the report.
- Same look as `reportPage()` (~line 714): his header, the top line, each part with its photos, Now/Soon/Good dots on
  checklist items, "Questions? Call or text Anthony" + his number, Save as PDF. `noindex`, `no-store`.
- "The whole report" picked: the page shows the full report inside it (split the HTML builder out of `reportPage()` and
  reuse it), so Turn off really stops that send. The report's own `/r/` link keeps working as today.
- Bad or turned-off token = the same plain "isn't valid any more" page the report uses.

### Step 3. The app (`src/app.js` + `src/app.css`)
- Job sheet (`jobSheet`, ~line 1808): after `notesBlock(j)` add the "Send to customer" card (button + Sent history).
  Move `quoteInPerson(s)` (~line 1829) down, after the Remind me / Customer card row (same words; it also stays on the
  customer card, ~line 2366, untouched).
- New sheet `sendSheet` with 4 steps: pick → words → preview → how. Back on each step keeps every tick and every word
  (no loss on swipe or Back; same "Discard your changes?" ask Settings uses).
  - Pick: notes from `S.notes[j.id]` (each photo its own tick), checklist items from `S.insp[j.id]` grouped
    Now / Soon / Good (only rated items; shown only when a checklist exists), "The whole report" only when it's finished
    (`d.done && d.tok`). Select all / none.
  - Words: top line filled in ("Hi {first}, here's what I found on your {car} today."), each part's box filled from his
    note (the note text, or the item's note for the customer). His saved note never changes.
  - Preview: the same layout the customer page uses, built from the same data the server will save.
  - How: Text a link = `smsHref(c.phone, body + link)` (Messages opens with it ready, as today), then the same
    "Did it go to {first}?" Yes / Not yet the quote text uses; Not yet keeps the send as "not sent" in the history.
    Text with photos = `navigator.share({ files, text })` and Email: Step 4.
- The old send inside the checklist (`inspShare`, ~line 1868): its "Text it to" opens the new send screen with
  "The whole report" ticked (Decision 2). Open the report / Copy link stay.
- Sent history on the job: "Today 4:12 PM · Text · 2 notes, 3 photos" + Open + Turn off.
- Look (`src/app.css`): pick rows (big tick boxes, 44 px tap targets), photo ticks on the thumbnails, Now/Soon/Good
  group headers in the report's colors, the preview frame, the sticky "Next" bar. Light and Dark both readable
  (≥4.5:1, as Settings did).

### Step 4. How each send goes

**Text a link:** as in Step 3 (Messages opens with the words + `/s/<tok>`).

**Text with the photos (test first)**
- On the How screen, fetch the picked photos through `/api/send/<tok>/photo/<n>` BEFORE he taps, so the tap calls
  `navigator.share` right away (iPhone drops the share if the tap waits on a download).
- Show the choice only when `navigator.canShare({ files })` says yes. If the share fails or is cancelled, say
  "Couldn't add the photos. Send the link instead?" and fall back to Text a link.
- NOT proven from a home-screen app on an iPhone. Jasper tries it on his own iPhone on the test copy before it ships.
  If it doesn't work there, the choice stays hidden and the link is the way.

**Email**
- Only when the customer has an email on file AND the email rule is met (Decision 1).
- `sendMail(env, cf, cid, "send", mail)` (~line 1290), built with `letter()` so it carries the one-line footer.
  The email has his top line, the parts with their photos, and a "See it online" button to `/s/<tok>`.
- Test copy (`mailDryRun`) writes it to its own outbox: nobody is mailed during proof.

### Step 5. Prove it on the test copy
- `node build.mjs avrsstage --deploy`, then a check in `ops/check-send.mjs` with the browser-proof skill:
  `node ~/.claude/skills/browser-proof/scripts/prove.mjs <the test copy link, README line 19> ops/check-send.mjs --engines=chrome --viewport=390x844@3 --viewport=375x667@2 --viewport=844x390@3`
- On a SAMPLE job (made-up customer): save a note with 2 photos, rate a Now item with a 🔒 note holding a marker word,
  then: Send to customer → tick one note + one photo + the Now item → reword → top line → preview shows exactly that →
  Text a link builds an `sms:` with a `/s/` link → open `/s/<tok>`: only the picked parts, the reworded words, the
  marker word nowhere on the page or in view-source → second send with other parts = a second link, history shows 2 →
  Turn off → the page says it isn't on any more → Email on the test copy lands in its outbox with the footer line.
- Regression: the old report `/r/<tok>` still opens; "Quote given in person" still saves from its new place; Notes & photos still save.
- Nothing cut off sideways at 375 or 844.

### Step 6. Harold
- Cold read of the screens, the customer page and the diff. Fix every P1 and P2, re-run the Step 5 check.

### Step 7. Jasper tries it
- On his own iPhone, on the test copy: the whole flow once, and the "Text with the photos" choice from the home-screen app.

### Step 8. Live (only after Jasper's go-live yes)
- Add a block at the top of `HOLD-LIVE.md` (what's in it, the proof, the undo point). The live deploy is held by that
  file: `node build.mjs avrs --deploy --ok-live` only on his yes.
- Live check, look only: `/s/<made-up>` answers the "isn't valid" page; open the Send screen on a real job and stop
  before sending; `node ops/check-alive.mjs --live` green. Undo: `wrangler rollback <previous version>` in `.build/avrs`.
- Then a short text for Anthony (Jasper sends it): where the button is, and that the in-person button moved.

## Bug sweep 12/2 (Harold, cold read of the demo + this plan)

Where this section and the steps above disagree, this section wins. Each line: what could go wrong → what the build
must do → how the Step 5 proof checks it.

1. **Select all can't be sent.** The caps (30 parts, 24 photos) are under one real job: the default checklist has 46
   points, plus up to 20 notes, plus the whole report. → Size the caps to the biggest job (80 parts, 60 photos); the
   count at the bottom of Pick warns before Next if a pick is over, never a refusal after preview.
   Proof: Select all on a finished 46-point checklist with notes sends and opens.
2. **When the link is made.** Making the `send:` record when the How screen opens (to fetch photos early) leaves live
   links behind on every Back, and an edit after that could send old words. → The record and its `/s/` link are made
   only on the final tap (Text a link / share / Email). Photos for the share button are fetched per job and photo
   (`GET /api/job/<appt>/photo?u=<address>`, signed in, address must belong to that job), not per send. If a record
   was made and he goes Back and changes anything, that link is voided and a new one made.
   Proof: open How, go Back, change a word, send: no `/s/` link from the back-out, the page shows only the new word.
3. **The whole report isn't frozen.** Saving only the report's token means a later "Update the report" or note edit
   changes what the customer already got. → Copy the report's rows (name, Now/Soon/Good, reading, customer note,
   photos) into the send record when it goes. Proof: send the whole report, edit a checklist note + update the report,
   reopen `/s/`: unchanged.
4. **Reworded item shown twice with different words.** Item ticked + whole report ticked: the full list kept the old
   note. → In the full list, an item he also ticked uses his reworded line. Proof: tick an item + whole report, reword
   it, the old words appear nowhere on the page. (Fixed in the demo.)
5. **Turn off leaves the photos up.** The page would show photos straight from the booking system's photo host, and
   those addresses keep working. → `/s/<tok>` serves its photos through `/s/<tok>/p/<n>` (`no-store`), so Turn off
   stops them too. The button says "Turn off link"; photo and email lines add "Photos already sent stay with
   {first}." The old `/r/` report link has no Turn off (unchanged). Proof: after Turn off, a photo address from that
   page answers the "isn't on any more" page.
6. **Wrong customer or job.** The server checks notes belong to the job, but not the customer or the checklist.
   → The server takes the customer (id, first name, phone, email, car) from the appointment and item names, ratings,
   readings and photos from `insp:<appt>`; only his words and which ids he ticked come from the phone. The share
   screen says "You pick {first} in Messages" (the share button can't fill the recipient). Proof: a POST with a note
   id from another job or another customer's id is refused / ignored; the page shows the job's own customer.
   (Demo fixed: the photos screen no longer shows the number as if it were filled in.)
7. **No mobile number, no email.** → No mobile on file: the text choices are hidden with "No mobile number on file".
   No mobile and no usable email: the Send card says "Add a mobile number or email on the customer card" and sends
   nothing. The Send card shows only when the job has a customer record (same rule as "Quote given in person").
   Proof: a sample job with no phone.
8. **Long notes cut.** Job notes hold up to 4,000 characters, the cap here was 600. → A note's words box takes up to
   4,000 with a live counter; the server refuses with a plain message rather than cutting silently. Proof: a 4,000
   character note arrives whole.
9. **"Not yet" was a dead end.** A not-sent line had only Open and Turn off. → It also has "Text it now" (same link,
   same words); Yes marks that line sent, no new line. Proof: Not yet, then Text it now, then Yes. (Fixed in the demo.)
10. **One photo dragged its note's words along.** → A photo ticked on its own starts with an empty words box;
    ticking the note itself brings its words back. Proof: tick one photo, the page shows only that photo. (Fixed in
    the demo.)
11. **An empty send could go.** All words cleared, no photo, no report: the page was just the header. → Next: send
    waits with "Nothing left to send"; the server refuses a send with no parts; the Sent line counts what actually
    went. Proof: clear every word, Next: send stays off. (Fixed in the demo.)
12. **The 🔒 proof was too narrow.** → Put marker words in the checklist-wide 🔒 note (`priv`) and in an item that has
    a 🔒 note but no customer note; run once with Select all and once through "Text it to" from both places it shows
    (the job and the checklist's report-ready card); check the page, its view-source, the text body and the email
    outbox; then delete the sample customer and job (the test copy uses the same booking account).

## Open decisions for Jasper (our default is picked)

1. **Email before his mailing address is set.** Every email we send carries the one-line footer with a postal
   address, and Anthony hasn't given one (his follow-up emails are off for that reason).
   **Default: Email shows only once his address is on file. Text works from day one.**
2. **The old send inside the checklist.** **Default: its "Text it to" opens the new Send screen with the whole report
   already ticked, so there's one way to send.** (Other choice: leave it as is.)
3. **How long a sent link keeps working.** **Default: until he taps Turn off.** (Other choice: links stop by
   themselves after 90 days.)

## Laptop vs now

Needs the laptop: the build, the test copy, Harold, going live. Done now: this plan and the rough look.

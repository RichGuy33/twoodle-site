# Twoodle SEO playbook (read this first)

Site: https://twoodle.app (static HTML, no build). Repo root is the site root.
Cloudflare Pages auto-deploys every push to `main`. App: Twoodle, a couples doodle-widget iPhone app by Taking Flight, Inc.
App Store: https://apps.apple.com/us/app/twoodle-couples-widgets/id6789469881
Google Play (Android, launched 2026-11-24): https://play.google.com/store/apps/details?id=app.rork.nvhca9qbywihzi01pvnox&hl=en_US

## The daily job: ONE new English guide per run (plus translations, see Translations below)
1. Pick the keyword.
   - If Search Console data is reachable (Chrome, property `sc-domain:twoodle.app`, Performance report, last 28 days), pick the best query with impressions but no dedicated page, or a page ranking 8-30 that deserves a stronger guide.
   - Otherwise take the next unchecked item in the backlog below.
2. Check the live search results with WebSearch (standard mode). Write something more useful and more honest than what ranks.
3. Create `guides/<slug>/index.html` by copying the structure of `guides/lovebox-alternative-app/index.html` (head meta, canonical, Article JSON-LD, FAQPage JSON-LD, footer). 900-1500 words, scannable, real answers.
4. Internal links: link the new guide from `guides/index.html` (new card), from the home page guide cards if it is one of the best, and add 2+ contextual links from existing related guides to it. Link out of it to 2+ related guides.
5. CTA: one inline CTA and one end-of-article CTA to the App Store link.
6. Add the URL to `sitemap.xml` with today's `lastmod`.
   **Date rule:** change an existing page's dates (JSON-LD `dateModified` and sitemap `lastmod`) only when its content has substantially changed (new or rewritten sections, or facts that change the advice). Adding a link, a source, a byline, a typo or small fact fix is NOT substantial: leave both dates alone. Never change `datePublished`. A guides index page that gains a card may get a new `lastmod`.
   **Sources and byline:** put a source link next to each factual claim about another product, service or platform (its US App Store listing, the maker's own page, Apple Support, or the original article), and say when you checked it. Link only pages you actually fetched in that run; if you can't verify a claim, leave it out. The byline stays "By the Twoodle team" (no personal names), links to `/about/`, and the Article JSON-LD `author` includes `"url": "https://twoodle.app/about/"`.
   **Editing translations:** never re-run `build_page()` on a page that already exists (it resets both dates and drops later edits). Edit the HTML in place.
7. Run `python3 scripts/check_site.py .` and fix every error.
8. Commit to `main` with a clear message and push. Cloudflare deploys automatically (about a minute).
9. In Search Console (if reachable), use URL inspection -> Request indexing for the new URL.

## Topic strategy (added 2026-12-23, Jason approved): long distance core + any-couple topics
- Long distance stays the core cluster (do not delete or weaken it). From now on, ALTERNATE the daily keyword: one run an LDR gap, the next run an any-couple topic (not LDR-specific) that sits close to the product: date ideas at home, love notes, anniversary ideas for any couple, small daily rituals, conversation starters, shared widgets/doodles, comparisons and how-tos with other couples apps. Check the last backlog entries to see which kind came last.
- Avoid generic advice that big sites own (therapy-style "fix your marriage", "signs he loves you"). Prefer practical, product-adjacent, honest angles with a clear next step. Keep the Accuracy rules; no medical/clinical claims, no invented stats; add the safety note when a topic touches harm or abuse.
- Any-couple guides must NOT say "long distance" in the title/slug unless relevant; mention that Twoodle works for couples in the same city too (the widget is shared whether you live together or apart). Link to related LDR guides where useful.
- Test: after ~10 any-couple guides, compare their Search Console impressions with the LDR guides (report in the notification) so Jason can decide whether to keep the mix.
- Backlog ideas (any-couple): date-ideas-at-home, small-daily-rituals-for-couples, anniversary-ideas-any-couple, conversation-starters-for-couples, how-to-write-a-love-note-that-lands, couples-widget-ideas-for-lock-screen, things-to-do-together-on-a-rainy-day, apps-for-couples-who-live-together.

## Translations (added 2026-11-19, Jason's instruction; this OVERRIDES "ONE guide per run")
Languages: es (Spanish, /es/guias/), pt (Portuguese-BR leaning, /pt/guias/), fr (French, /fr/guides/), de (German, /de/ratgeber/).
Every daily run now does BOTH:
1. Publish the new English guide as before, then publish its translation in all 4 languages (5 pages total for the new guide).
2. Catch-up: also translate at least 2 not-yet-translated existing English guides into all 4 languages (oldest first, by the order of the backlog below) until every English guide has all 4 translations. Check `scripts/translations.json` (English slug -> languages done) to see what is missing.
How:
- Do NOT machine-copy: localize. Re-pick the keyword in the target language (search the SERP in that language), adapt idioms, jokes and examples, and use a localized slug (ascii, lowercase, hyphens). Keep the playbook voice, accuracy rules and CTA structure. Same facts: iPhone app (iOS 18+) plus Android (launched 2026-11-24, see Accuracy rules), Home Screen doodles, prices in USD (say "US App Store prices, may vary in your country"), "check the App Store for the languages the app is available in" (we have NOT confirmed the app UI is localized; never claim it is or isn't).
- Build each page with `scripts/i18n.py` -> `build_page(lang, english_slug, localized_slug, content_dict)` (see the function docstring; a worked example of the content dict is any existing page's structure: title, desc, og_desc, h1, disclosure, body_html with the `{CTA1}` token, faq list, cta1, cta2, ps_html). Write your content/build script in the scratchpad, not in the repo.
- Then run `python3 scripts/i18n.py .` (rewrites links to translated versions, adds hreflang to English + translated pages, regenerates the 4 language index pages, adds new URLs to sitemap.xml). Then `python3 scripts/check_site.py .`.
- Links inside translated pages point at English guides until the translation exists; the script adds an "(in English)" note automatically and swaps to the translated page once it is built. Write links in the body as plain `/guides/<english-slug>/`.
- Request indexing in Search Console for the new English URL and as many translated URLs as time allows (URL inspection box at the top of the Overview page; paste URL, Enter, then Request indexing).
- Fonts are latin subset: fine for es/pt/fr/de. Do not add non-latin languages without adding fonts.
- Flag in the final summary that native-speaker review is still advisable.

## Indexing queue (request these first, then delete the lines)
STANDING RULE (Jason, 2026-11-21): ALWAYS request indexing for every new and catch-up URL in ALL languages (es/pt/fr/de), not just English. Order: new English URL, then its 4 translations, then catch-up translations, then language index pages. Search Console's daily quota is roughly 10 requests; when "Quota Exceeded" appears, stop and list leftovers here. Batch at most 3 URLs per browser_batch call (longer batches time out).
Already requested 2026-11-21: /guides/how-often-should-long-distance-couples-talk/ and its es/pt/fr/de translations, /es/guias/mejores-apps-widgets-para-parejas/.
Already requested 2026-11-22 (quota hit after 11): /guides/long-distance-relationship-games/ and its es/pt/fr/de, the es/pt/fr/de noteit-loklok-alternative translations, and the es + pt days-together translations.
Already requested 2026-11-23 (quota hit after 10): /guides/missing-your-partner-long-distance/ and its es/pt/fr/de, es/pt/fr/de widgetable-alternative, and /es/guias/mejores-apps-relacion-a-distancia/.
2026-12-01: requested 5, all confirmed (long-distance-first-visit-plan en/es/pt/fr/de); quota not reached; older leftovers not attempted.
2026-11-30: requested 5, all confirmed (how-to-watch-movies-together-long-distance en/es/pt/fr/de); older leftovers not attempted.
2026-11-29: requested 5, all confirmed (online-games-for-long-distance-couples en/es/pt/fr/de); quota not reached. Checked and already on Google (drop from the queue below): goodnight pt + fr, de widget-apps roundup. Remaining older leftovers below were not checked.
2026-11-28: requested 8, all confirmed (games-to-play-over-the-phone en/es/pt/fr/de, /pt/guias/como-manter-conexao-relacionamento-a-distancia/, /fr/guides/garder-le-lien-relation-a-distance/ (was already indexed), /de/ratgeber/einschlafritual-fernbeziehung/). Quota was NOT reached. Many old leftovers are already on Google: ALWAYS read the inspection status first and request only "URL is not on Google". Confirmed indexed 2026-11-28 (drop from the queue below): de verbunden-bleiben, the 4 language index pages, pt/fr/de best LDR apps, fr days-together counter, pt widget-apps roundup, countdown EN, es couple-joy, goodnight EN + es. NOT yet checked: goodnight pt/fr, the other older leftovers listed below.
2026-11-27: requested 11 (long-distance-relationship-tools en/es/pt/fr/de, gift-ideas es/pt/fr/de, fr + de time-zones; quota hit on the 12th, /pt/guias/como-manter-conexao-relacionamento-a-distancia/). After the next new pages, start the leftovers below at that pt URL.
Still to request, in this order. 2026-11-25: requested 10 (anniversary en/es/pt/fr/de, date-ideas es/pt/fr/de, stay-connected es). STILL TO REQUEST first: /pt/guias/como-manter-conexao-relacionamento-a-distancia/, /fr/guides/garder-le-lien-relation-a-distance/, /de/ratgeber/verbunden-bleiben-fernbeziehung/, then the 4 language index pages and the leftovers below. (updated 2026-11-24; NOTE: on 2026-11-24 the live site returned 404 for the new guide ~10 min after push, so ZERO indexing requests were made that day; check Cloudflare deploy first; NEW 2026-11-24, not yet requested: /guides/long-distance-goodnight-routine/ and its 4 translations, 8 translations of things-to-doodle and how-to-add-couples-widget, see sitemap): /pt/guias/melhores-apps-relacionamento-a-distancia/, /fr/guides/meilleures-apps-relation-a-distance/, /de/ratgeber/beste-apps-fernbeziehung/; older leftovers: /fr/guides/compteur-jours-ensemble-ecran-verrouille-iphone/, /de/ratgeber/tage-zusammen-zaehler-sperrbildschirm-iphone/, /pt/guias/melhores-apps-de-widgets-para-casais/, /fr/guides/meilleures-apps-widgets-pour-couples/, /de/ratgeber/beste-paar-apps-mit-widgets-iphone/, the es/pt/fr/de couple-joy-alternative pages, /guides/long-distance-countdown-until-we-meet/, /fr/guides/questions-relation-a-distance/, /de/ratgeber/fragen-fernbeziehung/, the es/pt/fr/de pages of countdown, draw-on-partners-lock-screen, lovebox-alternative-app (12), and the 4 language index pages.
Tips (indexing): inspect box is at about (660, 28) on the Overview page; deep links to /inspect 404. After Enter wait ~10s, click Request indexing at (1242, 326), then wait ~20s for the "Indexing requested" dialog (Dismiss at (953, 455)); clicking too early cancels the live test.
Tips: after pressing Enter wait ~10s then click Request indexing; "Something went wrong" -> retry once.
2026-12-02: requested 5, all confirmed (long-distance-closing-the-distance-plan en/es/pt/fr/de); quota not reached; older leftovers not attempted. 
2026-12-03: requested 5, all confirmed (long-distance-relationship-arguments en/es/pt/fr/de); quota not reached; older leftovers not attempted.
2026-12-04: requested 5, all confirmed (long-distance-christmas-ideas en/es/pt/fr/de); quota not reached; older leftovers not attempted.
2026-12-05: requested 5, all confirmed (long-distance-birthday-ideas en/es/pt/fr/de); quota not reached; older leftovers not attempted.
2026-12-06: requested 5, all confirmed (long-distance-relationship-jealousy-trust en/es/pt/fr/de); quota not reached; older leftovers not attempted.
2026-12-07: requested 5, all confirmed (long-distance-care-package-ideas en/es/pt/fr/de); quota not reached; older leftovers not attempted.
2026-12-08: requested 5, all confirmed (long-distance-touch-apps en/es/pt/fr/de); quota not reached; older leftovers not attempted.
2026-12-09: requested 5, all confirmed (twoodle-pricing-is-it-free en/es/pt/fr/de); quota not reached; older leftovers not attempted.
2026-12-10: requested 5, all confirmed (long-distance-relationship-bucket-list en/es/pt/fr/de); quota not reached; older leftovers not attempted.
2026-12-11: requested 5, all confirmed (long-distance-relationship-visit-budget en/es/pt/fr/de); quota not reached; older leftovers not attempted.
2026-12-12: requested 5, all confirmed (long-distance-valentines-day-ideas en/es/pt/fr/de); quota not reached; older leftovers not attempted.
2026-12-13: requested 5, all confirmed (long-distance-open-when-letters en/es/pt/fr/de); quota not reached; older leftovers not attempted.
2026-12-14: requested 5, all confirmed (how-to-comfort-your-partner-long-distance en/es/pt/fr/de); quota not reached; older leftovers not attempted.
2026-12-15: requested 5, all confirmed (what-to-talk-about-long-distance en/es/pt/fr/de); quota not reached; older leftovers not attempted.
2026-12-16: requested 5, all confirmed (drawing-games-for-long-distance-couples en/es/pt/fr/de); quota not reached; older leftovers not attempted.
2026-12-17: requested 5, all confirmed (free-apps-for-long-distance-couples en/es/pt/fr/de); quota not reached; older leftovers not attempted.
2026-12-18: requested 5, all confirmed (cute-apps-for-couples en/es/pt/fr/de); quota not reached; older leftovers not attempted.
2026-12-19: requested 5, all confirmed (long-distance-relationship-rules en/es/pt/fr/de); quota not reached; older leftovers not attempted.
2026-12-20: requested 5, all confirmed (couples-app-privacy-safety-checklist en/es/pt/fr/de); quota not reached; older leftovers not attempted.
2026-12-21: requested 5, all confirmed (long-distance-love-languages en/es/pt/fr/de); quota not reached; older leftovers not attempted.
2026-12-22: requested 5, all confirmed (long-distance-relationship-not-working en/es/pt/fr/de); quota not reached; older leftovers not attempted.
2026-12-23: requested 5, all confirmed (starting-a-long-distance-relationship en/es/pt/fr/de); quota not reached; older leftovers not attempted.
2026-12-24: requested 5, all confirmed (date-ideas-at-home en/es/pt/fr/de); quota not reached; older leftovers not attempted.
2026-12-25: requested 5, all confirmed (long-distance-relationship-friends-and-family en/es/pt/fr/de); quota not reached; older leftovers not attempted.
2026-12-26: requested 5, all confirmed (small-daily-rituals-for-couples en/es/pt/fr/de; first attempt on the English URL was rejected because the deploy was not live yet, retry worked); quota not reached; older leftovers not attempted.
2026-12-27: requested 5, all confirmed (long-distance-relationship-own-life en/es/pt/fr/de); quota not reached; older leftovers not attempted.
2026-12-28: requested 5, all confirmed (valentines-day-gift-ideas en/es/pt/fr/de); quota not reached; older leftovers not attempted.
2026-12-29: requested 5, all confirmed (valentines-day-date-ideas en/es/pt/fr/de); quota not reached; older leftovers not attempted.
2026-12-30: requested 5, all confirmed (valentines-day-ideas-at-home en/es/pt/fr/de); quota not reached; older leftovers not attempted.
2026-12-31: requested 5, all confirmed (valentines-day-love-notes-and-cards en/es/pt/fr/de); quota not reached; older leftovers not attempted.
2027-01-01: requested 5, all confirmed (anti-valentines-day-no-pressure-ideas en/es/pt/fr/de); quota not reached; older leftovers not attempted.
Catch-up COMPLETE 2026-11-27: gift-ideas translated; every English guide now has es/pt/fr/de. No catch-up quota until a gap appears in scripts/translations.json.

## Facebook posting (added 2026-11-27; Jason approved auto-posting without per-post review)
- Where: the "Twoodle" Facebook Page via Meta Business Suite in Chrome (composer: https://business.facebook.com/latest/composer?asset_id=1363352396852621). Post to that Page only. Feed link posts only: no Boost, no ad toggle, no Story share, no collaborators. Never touch existing or scheduled reels or other posts. No replies, comments or messages. Never type passwords.
- English guides only. While any English guide is missing from the log below: 3 posts per day in total, oldest unposted first (a new guide joins the end of the queue). Once caught up: 1 post per day, the new guide.
- Spacing: schedule at about 2:30pm, 5:30pm and 8:30pm Pacific (if a slot has passed, use the next one or the next day; never post all at once). One per day once caught up: 5:30pm.
- Caption: written for Facebook, warm and plain, 2-3 sentences: a hook plus one useful point from the guide. If it mentions or compares Twoodle, say we make it. Only claims that are in the guide; no prices, no invented stats or quotes. Then a blank line and the URL with ?utm_source=facebook&utm_medium=social
- No duplicates: before scheduling, check this log AND search the Published and Scheduled tabs (check the date range covers today). The composer spinner can hang after Publish/Schedule: do NOT click again; verify in a second tab.
- After each confirmed post, add a line to the log, commit and push.
### Facebook log (slug: date and time, Pacific)
- draw-on-partners-lock-screen: published 2026-11-27 about 2:40pm
- lovebox-alternative-app: scheduled 2026-11-27 5:30pm
- best-apps-for-couples-widgets: scheduled 2026-11-27 8:30pm
(the three 11-27 posts were confirmed on the Published tab 2026-11-28)
- couple-joy-alternative: scheduled 2026-11-28 2:30pm
- noteit-loklok-alternative: scheduled 2026-11-28 5:30pm
- days-together-lock-screen-counter: scheduled 2026-11-28 8:30pm
(the three 11-28 posts were confirmed on the Published tab 2026-11-29)
- widgetable-alternative: published 2026-11-29 2:33pm
- best-long-distance-relationship-apps: scheduled 2026-11-29 5:30pm
- things-to-doodle-for-your-partner: scheduled 2026-11-29 8:30pm
(2026-11-29 later run: both pending 11-29 posts confirmed on the Scheduled tab; day's 3 already filled, nothing added)
- how-to-add-couples-widget-iphone-home-screen: scheduled 2026-11-30 2:30pm
- long-distance-date-ideas: scheduled 2026-11-30 5:30pm
- how-to-stay-connected-in-a-long-distance-relationship: scheduled 2026-11-30 8:30pm
(all three confirmed on the Scheduled tab 2026-11-30; 11-29 posts confirmed on Published. Tip: check duplicates by searching "twoodle.app/guides" on the Scheduled tab; the "Links" post-type filter there showed empty even for scheduled link posts. The spinner hung with a "trouble completing your request" line on a post that did save.)
- short-love-notes-for-your-partner: scheduled 2026-12-01 2:30pm
- long-distance-relationship-time-zones: scheduled 2026-12-01 5:30pm
- long-distance-relationship-gift-ideas: scheduled 2026-12-01 8:30pm
(all three confirmed on the Scheduled tab 2026-12-01 via caption search; 11-30 posts confirmed on Published. Queue order for next runs: long-distance-relationship-questions, long-distance-countdown-until-we-meet, how-often-should-long-distance-couples-talk, long-distance-relationship-games, missing-your-partner-long-distance, long-distance-goodnight-routine, long-distance-anniversary-ideas, bond-touch-alternative, long-distance-relationship-tools, games-to-play-over-the-phone, online-games-for-long-distance-couples, how-to-watch-movies-together-long-distance, long-distance-first-visit-plan. Time field tip: click the hour segment, type 2 digits, click the minute segment, type 2 digits.)
- long-distance-relationship-questions: scheduled 2026-12-02 2:30pm
- long-distance-countdown-until-we-meet: scheduled 2026-12-02 5:30pm
- how-often-should-long-distance-couples-talk: scheduled 2026-12-02 8:30pm
(all three confirmed on the Scheduled tab 2026-12-02 via search "twoodle.app/guides"; the composer spinner hung after Schedule each time but all saved. Tips: click the text box via its element ref (find "Write into the dialogue box"), NOT by coordinates, or typing opens the keyboard-shortcuts dialog; wait ~8s for the link preview to load before touching the time; closing a Chrome tab can drop the tab group, so call tabs_context_mcp again. Queue order for next runs: long-distance-relationship-games, missing-your-partner-long-distance, long-distance-goodnight-routine, long-distance-anniversary-ideas, bond-touch-alternative, long-distance-relationship-tools, games-to-play-over-the-phone, online-games-for-long-distance-couples, how-to-watch-movies-together-long-distance, long-distance-first-visit-plan, long-distance-closing-the-distance-plan.)

- long-distance-relationship-games: scheduled 2026-12-03 2:30pm
- missing-your-partner-long-distance: scheduled 2026-12-03 5:30pm
- long-distance-goodnight-routine: scheduled 2026-12-03 8:30pm
(all three confirmed on the Scheduled tab 2026-12-03; 12-02 posts confirmed on Published. Queue order for next runs: long-distance-anniversary-ideas, bond-touch-alternative, long-distance-relationship-tools, games-to-play-over-the-phone, online-games-for-long-distance-couples, how-to-watch-movies-together-long-distance, long-distance-first-visit-plan, long-distance-closing-the-distance-plan, long-distance-relationship-arguments.)
- long-distance-anniversary-ideas: scheduled 2026-12-04 2:30pm
- bond-touch-alternative: scheduled 2026-12-04 5:30pm
- long-distance-relationship-tools: scheduled 2026-12-04 8:30pm
(all three confirmed on the Scheduled tab 2026-12-04; 12-03 posts confirmed on Published with the Post type "Links" filter, since caption search returned nothing there. Queue order for next runs: games-to-play-over-the-phone, online-games-for-long-distance-couples, how-to-watch-movies-together-long-distance, long-distance-first-visit-plan, long-distance-closing-the-distance-plan, long-distance-relationship-arguments, long-distance-christmas-ideas (seasonal: Jason may want it moved up).)
- games-to-play-over-the-phone: scheduled 2026-12-05 2:30pm
- online-games-for-long-distance-couples: scheduled 2026-12-05 5:30pm
- how-to-watch-movies-together-long-distance: scheduled 2026-12-05 8:30pm
(all three confirmed on the Scheduled tab 2026-12-05; 12-04 posts confirmed on Published. Queue order for next runs: long-distance-first-visit-plan, long-distance-closing-the-distance-plan, long-distance-relationship-arguments, long-distance-christmas-ideas (seasonal: Jason may want it moved up), long-distance-birthday-ideas.)
- long-distance-first-visit-plan: scheduled 2026-12-06 2:30pm
- long-distance-closing-the-distance-plan: scheduled 2026-12-06 5:30pm
- long-distance-relationship-arguments: scheduled 2026-12-06 8:30pm
(all three confirmed on the Scheduled tab 2026-12-06 via search "twoodle.app/guides"; 12-05 posts confirmed on Published with the Links filter. Queue order for next runs: long-distance-christmas-ideas (seasonal), long-distance-birthday-ideas, long-distance-relationship-jealousy-trust. Then 1 per day for each new guide.)
- long-distance-christmas-ideas: scheduled 2026-12-07 5:30pm
- long-distance-birthday-ideas: scheduled 2026-12-07 8:30pm
- long-distance-relationship-jealousy-trust: scheduled 2026-12-08 2:30pm
(all three confirmed on the Scheduled tab 2026-12-07 via search "twoodle.app/guides"; 12-06 posts confirmed on Published with the Links filter. Queue: long-distance-care-package-ideas next (12-08 5:30pm), then 1 per day for each new guide; 12-08 already has the jealousy post at 2:30pm. Tip: if the time field keeps its old value after changing the date, type the time again.)
- long-distance-care-package-ideas: scheduled 2026-12-08 5:30pm
- long-distance-touch-apps: scheduled 2026-12-08 8:30pm
(both confirmed on the Scheduled tab 2026-12-08; 12-07 posts confirmed on Published with the Links filter and the "This week" date range. Queue is now EMPTY: from here 1 post per day, the new guide, at 5:30pm.)

## TODO for Jason / next runs (found 2026-12-09)
- DONE 2026-12-12: swept the old pairing/weekly-price wording (en/es/pt/fr/de, home, support, llms.txt) after Jason confirmed the weekly plan is gone.
- twoodle-pricing-is-it-free: scheduled 2026-12-09 5:30pm
(confirmed on the Scheduled tab 2026-12-09 via search "Is Twoodle free"; 12-08 posts not re-checked this run. From here 1 post per day, the new guide, 5:30pm. Tip: if a day's slot has passed, use the next day.)
- long-distance-relationship-bucket-list: scheduled 2026-12-10 5:30pm
(confirmed on the Scheduled tab 2026-12-10 via search "bucket list". The earlier link posts were no longer on the Scheduled tab (search "twoodle.app/guides" empty), which only holds reels now. 1 per day from here.)
- long-distance-relationship-visit-budget: scheduled 2026-12-11 5:30pm
(confirmed on the Scheduled tab 2026-12-11 via search "visit budget". The Scheduled tab now lists only reels besides this post. 1 per day from here.)
- long-distance-valentines-day-ideas: scheduled 2026-12-12 5:30pm
(confirmed on the Scheduled tab 2026-12-12 via search "Valentine"; the spinner hung after Schedule but it saved. 12-11 post not re-checked this run.)
- long-distance-open-when-letters: scheduled 2026-12-13 5:30pm
(confirmed on the Scheduled tab 2026-12-13 via search "open when"; 12-12 post not re-checked this run.)
- how-to-comfort-your-partner-long-distance: scheduled 2026-12-14 5:30pm
(confirmed on the Scheduled tab 2026-12-14 via search "worst day ever"; 12-13 post not re-checked this run.)
- what-to-talk-about-long-distance: scheduled 2026-12-15 5:30pm
(confirmed on the Scheduled tab 2026-12-15 via search "four minutes in"; 12-14 post not re-checked this run.)
- drawing-games-for-long-distance-couples: scheduled 2026-12-16 5:30pm
(confirmed on the Scheduled tab 2026-12-16 via search "horse"; the spinner hung after Schedule but it saved. 12-15 post not re-checked this run.)
- free-apps-for-long-distance-couples: scheduled 2026-12-17 5:30pm
(confirmed on the Scheduled tab 2026-12-17 via search "line items"; 12-16 post not re-checked this run.)
- cute-apps-for-couples: scheduled 2026-12-18 5:30pm
(confirmed on the Scheduled tab 2026-12-18 via caption text; the spinner hung after Schedule but it saved. The Scheduled tab also lists reels not made by this job, one marked 'Failed to publish' (Dec 13 reel); left untouched. 1 per day from here.)
- long-distance-relationship-rules: scheduled 2026-12-19 5:30pm
(confirmed on the Scheduled tab 2026-12-19 via search "parole agreement"; the spinner hung after Schedule but it saved. 12-18 post not re-checked this run. 1 per day from here.)

- couples-app-privacy-safety-checklist: NOT POSTED 2026-12-20 (composer froze); scheduled 2026-12-21 5:30pm instead (confirmed on the Scheduled tab via search "Before you pair"). Typing worked this time via the text box ref (find, then click ref, then type).
- long-distance-love-languages: scheduled 2026-12-21 8:30pm (confirmed on the Scheduled tab via search "heartfelt paragraph"). The composer's default time showed 4:21pm at 22:20 UTC, so the UI clock is not Pacific; the slot times typed are the UI's. Time field tip: scroll_to the Time input ref, then click hour (383,401) and minute (408,401). From here 1 per day.
- long-distance-relationship-not-working: scheduled 2026-12-22 5:30pm (confirmed on the Scheduled tab via search "rough patches"; the spinner hung after Schedule but it saved. Default time in the composer was 2:25 PM; hour/minute fields at (370,204)/(396,204) after scrolling down). 1 per day from here.
- starting-a-long-distance-relationship: scheduled 2026-12-23 5:30pm (confirmed on the Scheduled tab via search "30-day plan"; 12-22 post not re-checked this run). 1 per day from here.
- date-ideas-at-home: scheduled 2026-12-24 5:30pm (confirmed on the Scheduled tab via search "date night in"; the spinner hung after Schedule but it saved. Composer default time was 2:28 PM; hour/minute fields at (427,214)/(453,214) after toggling Set date and time. 12-23 post not re-checked this run). 1 per day from here.

- long-distance-relationship-friends-and-family: scheduled 2026-12-26 5:30pm (confirmed on the Scheduled tab via search "odd tax of long distance"; the spinner hung after Schedule but it saved. The UI clock showed 7:17 PM on Dec 25, so the day's slot had passed. Date picker: click date field, click the day; time: click hour (373,263) / minute (393,263) after scrolling down). 12-24 post not re-checked. 1 per day from here.

- small-daily-rituals-for-couples: scheduled 2026-12-27 5:30pm (confirmed on the Scheduled tab via search "smallest one you will"; the spinner hung after Schedule but it saved. UI clock showed 2:34 PM Dec 26; the 12-26 5:30pm slot already held the friends-and-family post, so this went to 12-27. Typing: click the text box by ref_27, then type, and verify with a screenshot. Date field (215,548), hour (388,548), minute (409,548), Schedule (569,736). Scheduled tab list is virtualized: use the search box at about (1100,166)). 1 per day from here.

- long-distance-relationship-own-life: scheduled 2026-12-28 5:30pm (confirmed on the Scheduled tab via search "Waiting by the phone"; UI clock showed 8:02 PM Dec 27 so today's slot had passed; date picker field (205,553) after the link preview loads, day Dec 28 at (137,750), hour (373,553) / minute (393,553)). 1 per day from here.

- valentines-day-gift-ideas: scheduled 2026-12-29 5:30pm (confirmed on the Scheduled tab via search "heart-shaped chocolates"; the UI clock showed 3:20 PM Dec 28, and the own-life post holds today's 5:30pm slot; date field (200,253) after scrolling down, day Dec 29 at (177,459), hour (393,253) / minute (412,253)). 1 per day from here.

- valentines-day-date-ideas: scheduled 2026-12-30 5:30pm (confirmed on the Scheduled tab via search "fall apart"; the spinner hung after Schedule but it saved. UI clock showed 2:27 PM Dec 29 and today's 5:30pm slot holds the gift-ideas post. Date field (200,547) after the link preview loads, day Dec 30 at (203,503), hour (383,547) / minute (408,547)). 1 per day from here.

- valentines-day-ideas-at-home: scheduled 2026-12-31 5:30pm (confirmed on the Planner calendar via caption text; the spinner hung after Schedule but it saved. UI clock showed 2:26 PM Dec 30 and today's 5:30pm slot holds the date-ideas post; date field (236,711) after the link preview loads, day Dec 31 at (252,663), hour (420,711) / minute (444,711)). 1 per day from here.

- valentines-day-love-notes-and-cards: scheduled 2027-01-01 5:30pm (confirmed on the Scheduled tab via search "Skip the poetry"; the spinner hung after Schedule but it saved. UI clock showed 2:26 PM Dec 31 and today's 5:30pm slot holds the ideas-at-home post; date field (200,401) after scrolling down, next-month arrow, day Jan 1; hour (373,401) / minute (393,401)). 1 per day from here.

- anti-valentines-day-no-pressure-ideas: scheduled 2027-01-02 5:30pm (confirmed on the Scheduled tab via search "terrible movie"; UI clock showed 2:26 PM Jan 1 and today's 5:30pm slot holds the love-notes post; date field (210,160) after scrolling down, day Jan 2 at (284,254), hour (383,160) / minute (408,160)). 1 per day from here.

## AI visibility (added 2026-11-21, Jason's plan; inspired by a Ramp/CrowdReply post, numbers unverified)
- Every run, after `python3 scripts/i18n.py .`, also run `python3 scripts/make_md.py .` (needs beautifulsoup4; `pip install beautifulsoup4 --break-system-packages` if missing). It writes an open Markdown copy of every guide (`index.md` beside `index.html`, SAME content, never a different version for bots: no cloaking), adds `<link rel="alternate" type="text/markdown">`, and regenerates `/llms.txt`. Commit the generated files.
- Weekly (Saturdays, or when asked): Search Console question check (added 2026-11-26, Jason's instruction). REPORT ONLY: do not add or change headings or FAQs from this check until Jason approves. (The normal daily guide and translations still run.)
  - Property `sc-domain:twoodle.app` -> Performance -> Search results -> 3 months. Add filter -> Query -> Custom (regex). Run both:
    - English: `^(who|what|when|where|why|how|which|can|could|should|would|will|do|does|did|is|are|was|were|has|have)\b`
    - es/pt/fr/de (ends in a space or end of text, because `\b` mishandles accented words): `^(qué|que|cómo|como|cuándo|cuando|dónde|donde|por qué|por que|cuál|cual|cuáles|quién|cuánto|cuántos|cuanto|se puede|puedo|hay|o que|quando|onde|por quê|porque|qual|quais|quem|quanto|quantos|posso|pode|dá pra|da pra|tem como|existe|quoi|qu'est-ce que|qu'est-ce qu'une|qui|comment|quand|où|pourquoi|quel|quelle|quels|quelles|combien|est-ce|peut-on|peut on|puis-je|c'est quoi|wer|was|wann|wo|warum|wieso|weshalb|wie|welche|welcher|welches|kann|können|soll|sollte|gibt es|ist|sind|darf)( |$)`
  - Also skim the unfiltered query list (all rows) for questions both filters miss. Search Console hides some rare queries, so the list can be partial.
  - Favor high impressions with few clicks. For each, check the Pages tab for the page shown, then check whether that page (or its translation in the query's language) already answers the question. Note if the query predates the translation.
  - Useful match = a relevant question that the page does not clearly answer. Report useful matches to Jason (question, impressions, clicks, position, page, suggested answer spot) in the run's notification. One unclear or one-off query with 1 impression is weak evidence: say so. If there is nothing useful, don't notify about this check.
- Weekly (Saturdays, or when asked): AI-mention check. In Chrome, ask ChatGPT, Claude and Perplexity 5-8 buyer questions (e.g. "best app to send doodles to my partner's phone", "best couples widget apps iPhone", "long distance relationship apps", "lovebox alternative") and record whether Twoodle is mentioned, which pages are cited, and which competitors appear. Append a dated line to `AI_VISIBILITY.md` (create it). If not signed in or blocked, skip and say so; never create accounts.
- Later (needs Jason's OK per message): list the pages AI cites for those questions and draft honest outreach (ask list owners to include Twoodle) or disclosed replies for Jason to post himself. No paid or fake replies, no posting on Jason's behalf.

Weekly checks log: 2026-12-12 question check (191 queries): no useful gaps (watch-together questions covered; FR 'faut-il se parler tous les jours' 6 impressions already answered; price questions 1 impression each, answered by the pricing guide). AI-mention check skipped (task prompt limits scope). 2026-12-05 question check (3 months): no useful gaps. EN regex 7 queries, ES/PT/FR/DE regex 2, all 1-2 impressions; watch-online and days-counter questions are covered; 'is there a free version' (home, pos 5) is answered by 'Free to download' on the home page. AI-mention check skipped (task prompt limits scope). 2026-11-28 question check: no useful gaps (only question seen with more than 1 impression, FR "faut-il se parler tous les jours", 4 impressions, position 59.5, is already answered on the FR how-often page). AI-mention check skipped: the 2026-11-28 scheduled task prompt limits work to the repo, Search Console and Facebook Page posting.

## Voice: warm, funny, direct-response email copywriter
Write like a witty friend who happens to write killer sales emails (the Ben Settle / classic email-copywriter school), talking to ONE person about their relationship. Capture the feel, never copy anyone's phrasing.

Do:
- Open with a hook: a tiny story, a confession, a blunt claim, or a funny observation. Never "In today's fast-paced world" or "Whether you're X or Y".
- Short paragraphs. Often one line. Vary rhythm: a long sentence, then a punch.
- Talk to "you". Use contractions. First person plural ("we built...") is fine; Jason is an indie dev, so a little "small team, one very opinionated founder" charm is on-brand.
- Be opinionated and specific. Take a side, then back it up with real detail (what the feature does, what it costs, where it falls short).
- Humor is warm, self-deprecating and observational (couples habits, long-distance absurdity, bad doodle skills). Never mean, never at a partner's expense, never edgy.
- Open loops and curiosity: tease something useful, deliver it a few paragraphs later. Use plain subheads that are fun but still say what the section is about (Google reads them).
- Finish with a P.S. that has the CTA, one line, with personality.
- Tell small true stories or hypotheticals clearly framed as such ("Picture this:"). Never invent a real person, quote or testimonial.

Don't:
- No fake scarcity, fake deadlines, fake social proof, fear-mongering or manipulation. The email-copywriter craft here is the voice and storytelling, not the tricks.
- No hype words (revolutionary, game-changing, unlock, seamless), no emoji walls, no "In conclusion", no listicle filler.
- Do not sacrifice the answer. The guide must still fully answer the search query within the first screen or two; the personality is the delivery, not a delay. Clear steps, tables and FAQ sections stay.
- Do not weaken the Accuracy rules below. Funny never beats correct.

Self-check before pushing: read the intro aloud. If it could be pasted into any other app's blog unchanged, rewrite it. Cut every sentence that doesn't earn its place.

## Entity consistency (helps Google and AI assistants know what Twoodle is)
- Always write the name as "Twoodle" (app: "Twoodle: Couples Widgets"), publisher "Taking Flight, Inc.", and describe it the same way: an iPhone app for couples that sends doodles to a partner's Home Screen widget, with Lock Screen widgets for love notes and days together.
- Link the App Store page the same way every time. Keep the Organization/SoftwareApplication markup on the home page in sync with what the guides say.
- Prefer plain factual sentences that answer a question in the first 2 lines of a section. Those get quoted by search and AI answers.

## Accuracy rules (non-negotiable)
- UPDATED 2026-11-24 (Jason): Twoodle is now on iPhone AND Android (Android launched 2026-11-24). The iPhone app needs iOS 18+. Do NOT write "iPhone only" or "Android is not available" in new content. Pairing across iPhone and Android: do not claim cross-platform pairing, store listing details or Android widget specifics until verified on the Google Play listing / by Jason; when unsure, say "Twoodle is available for iPhone and Android" and link the App Store (add the Google Play link once Jason provides it).
- Price (Jason confirmed 2026-12-12: the weekly plan is GONE): free to download and pairing is FREE; doodles, notes, widgets and other features are Twoodle Pro at $39.99/year, with a 7-day free trial for eligible new subscribers on the yearly plan; one subscription covers both partners. Never write that Pro unlocks pairing or mention a weekly price. Re-verify on the store pages before quoting.
- The Home Screen/iPhone wording below ("Doodles ... Home Screen widget only", Lock Screen widgets, iOS 18+) describes the iPhone app and stays true for it.
- DONE 2026-11-24: all published pages (en/es/pt/fr/de, home, support) updated for Android + $39.99/yr; the FAQ answer is now "Yes. Twoodle launched on Android in November 2026... check the Google Play listing". Google Play link added 2026-11-24 (second button `class="btn alt"` next to every App Store CTA, home markup, llms.txt, scripts/i18n.py template). New pages: put both buttons in every CTA (i18n.py does it automatically for translations; copy the English CTA block with both buttons). STILL TODO: verify Android features and iPhone<->Android pairing with Jason, then replace the hedged "check the store listings" wording.
- Doodles go to the partner's **Home Screen widget only** (not the Lock Screen). Lock Screen has widgets: Love Note (Lock or Home Screen), Days Together (Lock Screen), optional Distance widget. Live "draw together" uses a Lock-Screen-styled shared canvas inside the app.
- Other features: Mood, Distance Bubbles, nudges, gallery, important dates. Account is auto-created (no sign-up). Delete via Settings -> Delete my account.
- Privacy: no ads, no selling data, no cross-app tracking. Location only if the Distance widget is enabled.
- Competitor posts must be honest and factual: include "when <competitor> is better", disclose that Twoodle is our app, no invented stats, no fake reviews, no disparagement. Check competitor claims on their store pages.
- Do not claim features Twoodle lacks. If unsure, leave it out.

## Backlog (mark [x] when published)
- [x] draw-on-partners-lock-screen
- [x] lovebox-alternative-app
- [x] best-apps-for-couples-widgets (published 2026-11-08; originally: honest roundup of 6-8 apps incl. Twoodle, disclosed, each with real pros/cons and "best for"; check each app's store page; Twoodle must not always come first)
- [x] couple-joy-alternative (published 2026-11-09)
- [x] noteit-loklok-alternative (published 2026-11-10) (widget doodle apps compared)
- [x] days-together-lock-screen-counter (published 2026-11-10) (relationship day counter widget how-to)
- [x] widgetable-alternative (published 2026-11-11)
- [x] best-long-distance-relationship-apps (published 2026-11-12)
- [x] things-to-doodle-for-your-partner (published 2026-11-13)
- [x] how-to-add-couples-widget-iphone-home-screen (published 2026-11-14)
- [x] long-distance-date-ideas (published 2026-11-16; keyword source: Search Console LDR query cluster)
- [x] how-to-stay-connected-in-a-long-distance-relationship (published 2026-11-16; keyword source: Search Console LDR query cluster + People Also Ask)
- [x] short-love-notes-for-your-partner (published 2026-11-16; keyword source: backlog empty, Search Console tab did not load; chosen from SERP check on couple-widget notes)
- [x] long-distance-relationship-time-zones (published 2026-11-17; keyword source: Search Console LDR query cluster, gap in existing LDR guides; SERP checked)
- [x] long-distance-relationship-gift-ideas (published 2026-11-18; keyword source: Search Console LDR query cluster, all exact queries already covered so chose adjacent LDR gap; SERP not deeply checked)
- [x] long-distance-relationship-questions (published 2026-11-19; keyword source: Search Console LDR query cluster (all exact queries already covered), chose adjacent gap; SERP checked: crowded with 100-500 question lists, so angle is 30 questions sorted by moment)
- [x] long-distance-countdown-until-we-meet (published 2026-11-20; keyword source: Search Console LDR cluster, exact queries covered so chose adjacent gap; SERP not checked)
- [x] how-often-should-long-distance-couples-talk (published 2026-11-21; keyword source: Search Console showed only 16 queries, all already covered, so chose adjacent LDR gap; SERP checked)
- [x] long-distance-relationship-games (published 2026-11-22; keyword source: Search Console still only 16 queries, all covered, so chose adjacent LDR gap; SERP checked: crowded 15-35 game lists, angle is 12 games sorted by effort plus async doodle games)
- [x] missing-your-partner-long-distance (published 2026-11-23; keyword source: Search Console still only 16 queries, all covered, so chose adjacent LDR gap; SERP checked: generic coping lists, angle is 12 small actions sorted by moment, with doodles as one option)
- [x] long-distance-goodnight-routine (published 2026-11-24; keyword source: Search Console still only 16 queries, all covered, so chose adjacent LDR gap; SERP checked: generic date-idea/goodnight-text lists, angle is 10 rituals sorted by energy and time zone overlap)
- [x] long-distance-anniversary-ideas (published 2026-11-25; keyword source: Search Console still only 17 queries, all covered, so chose adjacent LDR gap; SERP checked: crowded with 7-30 idea lists, angle is 12 ideas by budget/effort plus a 2-week plan)
- [x] bond-touch-alternative (published 2026-11-26; keyword source: Search Console 28-day query "apps like bond touch", 21 queries total, no dedicated page; Bond Touch facts checked on bond-touch.com + App Store 2026-11-26)
- [x] long-distance-relationship-tools (published 2026-11-27 with es/pt/fr/de; keyword source: Search Console 28 days, "tools for long distance relationships" 23 impressions, 0 clicks, position 80, only the apps roundup ranking)
- [x] games-to-play-over-the-phone (published 2026-11-28 with es/pt/fr/de; keyword source: Search Console 28 days, "fun games for couples to play over the phone" (1 impression) plus FR/ES phone-game queries (weak evidence, 29 queries total); SERP checked: results lean to texting/app/video games, angle is 15 voice-only games sorted by mood)
- [x] online-games-for-long-distance-couples (published 2026-11-29 with es/pt/fr/de; keyword source: Search Console 28 days, "online games for couples long distance" (2 impressions, position 45) plus ES "juegos para parejas online"/"juegos para jugar en pareja online"; weak evidence, 40 queries total. Angle: named games with source links, cost, how to join and catches; distinct from the idea-based LDR games guide)
- [x] how-to-watch-movies-together-long-distance (published 2026-11-30 with es/pt/fr/de; keyword source: Search Console 28 days, 46 queries, exact guide topics already covered, so chose an adjacent gap in the LDR/tools cluster ("tools for long distance relationships", 29 impressions); weak evidence, no direct movie query. SERP checked: older multi-service lists; angle is 4 methods with sourced requirements and catches)
- [x] long-distance-first-visit-plan (published 2026-12-01 with es/pt/fr/de; keyword source: Search Console 28 days, 58 queries, all exact topics already covered, so chose an adjacent LDR gap (first visit / reunion / goodbye); SERP checked: lists of visit tips and first-meeting questions, angle is pre-trip checks, anchors not schedule, a goodbye plan; no external product claims)
- [x] long-distance-closing-the-distance-plan (published 2026-12-02 with es/pt/fr/de; keyword source: Search Console 28 days, 69 queries, all exact topics already covered, so chose an adjacent LDR gap (closing the distance / who moves); SERP checked: generic LDR tip lists plus one dedicated plan page; angle is 4 steps, decision table, checkpoints, trial stay; no external product claims)
- [x] long-distance-relationship-arguments (published 2026-12-03 with es/pt/fr/de; keyword source: Search Console 28 days, 88 queries, exact topics already covered, so chose an adjacent LDR gap (arguments over text); weak evidence, no direct query. SERP checked: generic tip lists; angle is channel table, pause scripts, call rules, making up; no external product claims)
- [x] long-distance-christmas-ideas (published 2026-12-04 with es/pt/fr/de; keyword source: Search Console 28 days, 110 queries, exact topics covered, so chose a seasonal adjacent LDR gap (holidays apart); weak evidence, no direct query. SERP checked: mostly idea and gift lists; angle is call window, two rituals, quiet hour, two New Year's midnights; no external product claims)
- [x] long-distance-birthday-ideas (published 2026-12-05 with es/pt/fr/de; keyword source: Search Console 28 days, 117 queries, exact topics covered, so chose an adjacent LDR gap (partner's birthday apart); weak evidence, no direct query. SERP checked: mostly long idea lists; angle is three timed moments, one ritual, budget tiers, backup plan; no external product claims)
- [x] long-distance-relationship-jealousy-trust (published 2026-12-06 with es/pt/fr/de; keyword source: Search Console 28 days, 131 queries, exact topics covered, so chose an adjacent LDR gap (jealousy and trust); weak evidence, no direct query. SERP checked: generic therapist/blog tip lists; angle is information gaps, 3 wobble types table, a no-fight script, what not to do (no phone checking), when to seek help; no external product claims)
- [x] long-distance-care-package-ideas (published 2026-12-07 with es/pt/fr/de; keyword source: Search Console 28 days, 143 queries, exact topics covered, so chose an adjacent gap next to the gift queries (care package / colis / Care-Paket); weak evidence, no direct care-package query. SERP checked: mostly idea lists; angle is a five-item formula, ideas by moment, shipping checklist, open-together; no external product claims)
- [x] long-distance-touch-apps (published 2026-12-08 with es/pt/fr/de; keyword source: Search Console 28 days, 159 queries, "long distance touch app" (2 impressions, position 64.5) plus the Bond Touch cluster, no dedicated page; weak evidence. SERP checked: mostly single app store listings; angle is 4 ways incl. free iMessage Digital Touch, a two-minute delivery test and a tap code; Apple, Bond Touch, LoveTap and Miss Your Touch pages fetched 2026-12-08)
- [x] twoodle-pricing-is-it-free (published 2026-12-09 with es/pt/fr/de; keyword source: Search Console 28 days, 168 queries, exact topics covered; chose brand/pricing questions ("is it free", "any free app", "only for iphone?", "is it safe"), weak evidence. Facts from App Store + Google Play listings read 2026-12-09: pairing free, Pro $39.99/yr, 7-day trial on yearly, per couple; weekly plan NOT in the listing)
- [x] long-distance-relationship-bucket-list (published 2026-12-10 with es/pt/fr/de; keyword source: Search Console 28 days, 174 queries, exact topics covered, so chose an adjacent LDR gap (shared bucket list); weak evidence, no direct query. SERP checked: long idea lists; angle is 3 columns (apart/visit/together), 15-minute build, 4 rules, monthly check-in; no external product claims)
- [x] long-distance-relationship-visit-budget (published 2026-12-11 with es/pt/fr/de; keyword source: Search Console 28 days, 186 queries, exact topics covered, so chose an adjacent LDR gap (visit costs and splitting them); weak evidence, no direct query. SERP checked: generic money-saving tip lists; angle is a one-page worksheet, 4 split methods table, 10 savings tips, a tension script; no external product claims)
- [x] long-distance-valentines-day-ideas (published 2026-12-12 with es/pt/fr/de; keyword source: Search Console 28 days, 191 queries, exact topics covered, so chose a seasonal adjacent LDR gap (Valentine's apart, next to the birthday and occasion queries); weak evidence, no direct query. SERP checked: long idea lists; angle is 4 pieces, budget table, 3-week timeline, backup plan; pt targets Dia dos Namorados (June 12 in Brazil); no external product claims)
- [x] long-distance-open-when-letters (published 2026-12-13 with es/pt/fr/de; keyword source: Search Console 28 days, 198 queries, exact topics covered, so chose an adjacent gap next to the love-note and gift queries (open when letters); weak evidence, no direct query. SERP checked: long topic lists; angle is 25 ideas by mood, a three-part formula with example, sending and digital versions; no external product claims)
- [x] how-to-comfort-your-partner-long-distance (published 2026-12-14 with es/pt/fr/de; keyword source: Search Console 28 days, 199 queries, exact topics covered, so chose an adjacent LDR gap (comforting a partner on bad or sick days); weak evidence, no direct query. SERP checked: generic cheer-up and support tip lists; angle is ask-first question, needs table, sick-day shift, safety note; no external product claims)
- [x] what-to-talk-about-long-distance (published 2026-12-15 with es/pt/fr/de; keyword source: Search Console 28 days, 205 queries, exact topics covered, so chose an adjacent gap next to the phone-call and questions queries (running out of things to say); weak evidence, no direct query. SERP checked: topic and question lists; angle is a 2-minute fix for a flat call, 24 prompts by energy, a "tell them" note, when silence is fine; no external product claims)
- [x] drawing-games-for-long-distance-couples (published 2026-12-16 with es/pt/fr/de; keyword source: Search Console 28 days, 208 queries, exact topics covered, so chose an adjacent gap next to the games cluster and "couple drawing app widget"; weak evidence, no direct query. SERP checked: broad LDR game lists, few dedicated drawing pages; angle is 12 games split live vs time zones, no talent needed; no external product claims)
- [x] free-apps-for-long-distance-couples (published 2026-12-17 with es/pt/fr/de; keyword source: Search Console 28 days, 219 queries, price queries "any free app", "free aps", "it needs to be free", "is it free" with no dedicated page; weak evidence. SERP checked in all 5 languages: app lists and store listings; angle is 7 apps each with its catch, a how-to-tell checklist and a $0 week; WhatsApp, Apple, Google and skribbl.io pages fetched 2026-12-17)
- [x] cute-apps-for-couples (published 2026-12-18 with es/pt/fr/de; keyword source: Search Console 28 days, 231 queries, 'cute apps for couples' cluster (cute app(s)/couple app(s), ~5 impressions total) with no dedicated page; weak evidence. SERP checked in English only: generic lists plus App Store listings; angle is 4 kinds of cute with a cost for each. Cozy Couples and Lovio facts from App Store listings via stored copies dated 2026-11-28 and 2026-12-03 (the Between and Lovewick fetches were not permitted, so they are not in the guide). Translations localized by title/slug but SERPs not re-checked per language)
- [x] long-distance-relationship-rules (published 2026-12-19 with es/pt/fr/de; keyword source: Search Console 28 days, 238 queries, exact topics covered, so chose an adjacent LDR gap (ground rules / agreements); weak evidence, no direct query. SERP checked in English only: generic tip lists; angle is six shared decisions, one-page template, 3-month review, rules that backfire; no external product claims)
- [x] couples-app-privacy-safety-checklist (published 2026-12-20 with es/pt/fr/de; keyword source: Search Console 28 days, 245 queries, exact topics covered; chose safety/privacy questions ('is it safe', 'is widgetable a safe app?'), weak evidence. SERP not checked. Apple App Privacy page fetched 2026-12-20; Twoodle facts from /privacy/ and Play listing read 2026-12-09; no competitor claims)
- [x] long-distance-love-languages (published 2026-12-21 with es/pt/fr/de; keyword source: Search Console 28 days, 253 queries, exact topics covered, so chose an adjacent LDR gap (love languages); weak evidence, no direct query. SERP checked in English only: crowded with blog lists; angle is 5 languages x small/bigger move table, 10-minute find-yours questions, mismatch fix, honest caveat; no external product claims)
- [x] long-distance-relationship-not-working (published 2026-12-22 with es/pt/fr/de; keyword source: Search Console 28 days, 260 queries, exact topics covered, so chose an adjacent LDR gap (is it working / warning signs); weak evidence, no direct query. SERP checked in English only: generic 7-15 sign lists; angle is normal-vs-warning table, 6 questions, calm-talk script, kind ending, safety note; no external product claims)
- [x] starting-a-long-distance-relationship (published 2026-12-23 with es/pt/fr/de; keyword source: Search Console 28 days, 272 queries, exact topics covered, so chose an adjacent LDR gap (starting out / first 30 days); weak evidence, no direct query. SERP not checked; no external product claims)
- [x] date-ideas-at-home (published 2026-12-24 with es/pt/fr/de; any-couple turn; keyword source: Search Console 28 days reachable in Chrome, 285 queries, nothing exact left, so took the any-couple backlog item; SERP checked in English only: long idea lists; angle is 12 ideas sorted by energy, 10-minute setup, mistakes table; no external product claims)
- [x] long-distance-relationship-friends-and-family (published 2026-12-25 with es/pt/fr/de; LDR turn; keyword source: Search Console reachable in Chrome but no exact query left, so chose an adjacent LDR gap (meeting each other's friends and family); SERP not checked; no external product claims)
- [x] small-daily-rituals-for-couples (published 2026-12-26 with es/pt/fr/de; any-couple turn; keyword source: Search Console 28 days reachable in Chrome, 298 queries, no exact query left, so took the any-couple backlog item; SERP not checked; no external product claims)
- [x] long-distance-relationship-own-life (published 2026-12-27 with es/pt/fr/de; LDR turn; keyword source: Search Console 28 days reachable in Chrome, 308 queries, no exact query left, so chose an adjacent LDR gap (keeping your own life / waiting by the phone); SERP not checked; no external product claims)
- [ ] PRIORITY (Jason, 2026-12-28): Valentine's Day cluster, publish BEFORE the normal alternation and finish by about 2027-01-15 (Valentine's is Feb 14; new pages need weeks to index). One per run, in this order (gifts first because of shipping lead times), each with es/pt/fr/de (pt: keep Dia dos Namorados on June 12 in Brazil in mind, so localize the angle rather than copying Feb 14). Link each from long-distance-valentines-day-ideas and back; link to date-ideas-at-home and short-love-notes-for-your-partner where relevant:
  1. [x] valentines-day-gift-ideas (published 2026-12-28 with es/pt/fr/de; keyword source: backlog priority item, Search Console not checked; SERP not checked; no external product claims) (any couple; by budget and by type, plus a shipping/order-by note; no invented prices or stats; link long-distance-relationship-gift-ideas and long-distance-care-package-ideas)
  2. [x] valentines-day-date-ideas (published 2026-12-29 with es/pt/fr/de; keyword source: backlog priority item, Search Console not checked; SERP not checked; no named venues or prices) (outside the house: cheap, no-reservation, and weather-proof options; NO named restaurants or local claims)
  3. [x] valentines-day-ideas-at-home (published 2026-12-30 with es/pt/fr/de; keyword source: backlog priority item, Search Console not checked; SERP not checked; no brands or prices) (any couple, same city or apart; budget tiers, 10-minute setup, no reservations)
  4. [x] valentines-day-love-notes-and-cards (published 2026-12-31 with es/pt/fr/de; keyword source: backlog priority item, Search Console not used; SERP not checked; no brands, venues or prices) (what to write, 20 short examples, how to deliver on a widget or by post)
  5. [x] anti-valentines-day-no-pressure-ideas (published 2027-01-01 with es/pt/fr/de; keyword source: backlog priority item, Search Console not used; SERP not checked; no brands, venues or prices) (couples who dislike the holiday; honest, low-key)
  SKIPPED on purpose: "best restaurants for Valentine's Day" (local, we cannot verify places, Yelp/OpenTable-type sites own it, no tie to Twoodle). If wanted, only a how-to-book/choose-a-restaurant tips page with no named venues.
  After these five: refresh long-distance-valentines-day-ideas in late January (facts check; change dates only if substantial). In early February re-share the Valentine's guides on Facebook (the normal 1 per day applies, so queue them oldest first).
  ALL FIVE VALENTINE'S GUIDES DONE 2027-01-01. Next: the DATA-BACKED TOPICS item below (support/comfort cluster first), then resume with the any-couple/LDR alternation afterwards.
- [ ] DATA-BACKED TOPICS (added 2026-12-29 from Search Console, 28 days vs previous; weak evidence, mostly 0-2 clicks per page). After the Valentine's five, write these BEFORE returning to the any-couple/LDR alternation; re-check Search Console about 2027-01-12 and adjust. Each with es/pt/fr/de (non-English pages are already earning clicks, so localize carefully):
  1. Support/comfort cluster (strongest signal: how-to-comfort-your-partner-long-distance 211 impressions; pt/de/es versions already get clicks): how to support a partner who is sick; who is stressed or burned out; who is grieving; who lost a job or has exams; how to be there without trying to fix things. Keep the safety note for harm/abuse topics and no medical or clinical claims.
  2. Phone/voice activities (games-to-play-over-the-phone 233 impressions; query "games to play on the phone" 33): things to do on a phone call, calls with nothing to say, voice-only date night, a "phone call date" structure.
  3. Alternatives/comparisons (queries "apps like bond touch" 5 to 22 impressions, "tools for long distance relationships" 48): more honest "X alternative" and "apps for ..." pages, disclosed, sourced from store pages fetched that run.
  4. "Free" and "cute" app queries (1 click each): keep the existing free-apps and cute-apps guides fresh; refresh before writing new ones.
  Observations: brand queries are flat to down ("twoodle app" 27 to 18 clicks); any-couple guides show no traction yet (test after ~10).
- [ ] NEXT (any-couple turn): conversation-starters-for-couples, how-to-write-a-love-note-that-lands, couples-widget-ideas-for-lock-screen... then alternate back to an LDR gap
- [ ] (old note) an adjacent LDR gap, then alternate to an any-couple idea (conversation-starters-for-couples, how-to-write-a-love-note-that-lands, couples-widget-ideas-for-lock-screen...)
- [ ] (backlog empty: add ideas from Search Console queries; note Chrome is always signed in to Search Console, always use it)

When the backlog runs low, add new keyword ideas from Search Console queries or from real People Also Ask results.

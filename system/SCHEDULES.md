# The Schedules Board — ScrollVerse

> "All The schedules for all apps run thru git hub this how you will communicate system wide instructions and upgrades"
> — the founder, 29 Nov 2026

This board is the canonical registry of every house schedule. The machine-readable
registry is [`system/schedules.json`](schedules.json); the protocol that governs
this board is [`system/INSTRUCTIONS.md`](INSTRUCTIONS.md). Registry version **v1**,
generated 29 Nov 2026 from a full inventory of the saved schedules — every job as
found, nothing invented, nothing omitted.

**Counts:** 45 schedules inventoried — 19 house schedules (15 enabled, 4 disabled)
and 26 runtime-managed system jobs (listed separately below).

## House schedules

| Schedule | Cadence | State | Purpose |
|---|---|---|---|
| FIRST FRAME anime — daily episode (`first-frame-anime-daily`) | Daily 08:00 America/New_York | Enabled | Build and deliver the next FIRST FRAME anime episode each morning; removes itself after Episode 8 (Sun 6 Dec 2026). |
| Legion 21-day practice — daily cycle (`legion-21-day-practice`) | Daily 07:16:50 America/New_York | Enabled | Seal each day of the Legion's 21-day practice, update the progress record, and sync practice-progress.json to scrollverse.co; removes itself on Day 21 (19 Dec 2026). |
| House Tracker daily sweep (`house-tracker-daily-sweep`) | Daily 07:59:06 (user's current timezone) | Enabled | Run the House Tracker artifact's refreshSweep action — the daily silent sweep of the house asset registry. |
| LISC / Verizon grant finalist watch (`lisc-verizon-finalist-watch`) | Daily 10:46:59 (user's current timezone) | Enabled | Watch Gmail for LISC / Verizon $10,000 grant finalist or decision mail for SCROLL VERSE LLC; report only on news. |
| SAM.gov validation decision watch (`sam-gov-validation-watch`) | Daily 11:04:01 (user's current timezone) | Enabled | Watch Gmail for the GSA/SAM.gov entity-validation decision (INC-GSAFSD21926531); silent until the decision lands. |
| Quantum Research Desk — standing pass (`quantum-research-desk-pass`) | Every 6 hours | Enabled | Four-lens research sweep; sealed digest written and one line appended to the desk ledger. |
| Heartbeat (`heartbeat`) | Every 30 minutes | Enabled | Runtime heartbeat loop — periodic wake that checks for anything needing attention. |
| Sovereign Empire anime — daily episode (`sovereign-empire-anime-daily`) | Daily 08:00 America/New_York | Enabled | Deliver the next Sovereign Empire anime episode each morning; removes itself after Episode 8 (Fri 4 Dec 2026). |
| Throne Warden anime — daily episode (`throne-warden-anime-daily`) | Daily 08:00 America/New_York | Enabled | Run the next Throne Warden anime episode each morning; removes itself after Episode 8 (Sat 5 Dec 2026). |
| ScrollVerse Transmissions — podcast flood (`transmissions-weekly-episode`) | Weekly Mon, Wed, Fri 10:48:40 (user's current timezone) | Enabled | Produce one podcast episode per run from the rotating angle slate and publish it through the feed lane. |
| Storybook format build (`storybook-format-weekly-build`) | Weekly Thu 10:48:40 (user's current timezone) | Enabled | Build the next storybook in census order through the full flagship format pipeline — one book per week, perpetual. |
| YouTube Studio pilot watch (`youtube-studio-pilot-watch`) | Weekly Mon 10:48:40 (user's current timezone) | Enabled | Check weekly for YouTube Studio's "Request to create a new channel" pilot option; reports only when it appears. |
| New project genesis — monthly brief (`new-project-genesis-monthly`) | Monthly on the 1st, 10:48:40 (user's current timezone) | Enabled | Conceive and scope one new project per month and write the genesis brief; the founder's word starts any build. |
| Pressing 2 — Instagram resume (`pressing2-ig-resume`) | Once — Mon 30 Nov 2026, 08:33:36 America/New_York | Enabled | Publish Pressing 2 pieces B–L to Instagram @chaishill from the saved swap log; hard stop on any 429. |
| Freed Fellowship — Dec 1 submit reminder (`freed-fellowship-dec1-submit-reminder`) | Once — Tue 1 Dec 2026, 09:06:24 America/New_York | Enabled | Remind the founder to tap Submit once on the staged Freed Fellowship application in Safari and send the confirmation screenshot. |
| Daily Gmail summary for ScrollVerse (`daily-gmail-summary-scrollverse`) | Daily 15:43:01 (user's current timezone) | **Disabled** | Summarize the last 24h of Gmail — GitHub failures, Stripe updates, billing alerts — in the main chat. |
| ScrollVerse daily newsletter — all socials (`daily-newsletter-all-socials`) | Daily 19:11:11 (user's current timezone) | **Disabled** | Post the daily newsletter digest to the Facebook profile and Instagram @chaishill and @chasedreamz_management. |
| Share ScrollVerse everywhere, daily (`share-all-places-daily`) | Daily 10:48:40 (user's current timezone) | **Disabled** | Share the next ScrollVerse site in the daily rotation across Facebook and Instagram, with the full site list appended. |
| Unclaimed property quarterly recheck (`unclaimed-property-quarterly`) | Monthly on the 18th, 08:00 America/New_York (acts only Feb, May, Aug, Nov) | **Disabled** | Quarterly NJ + NY unclaimed-property recheck for Chais Hill and his LLCs; never files a claim — claiming is the founder's hand only. |

## Runtime-managed system jobs

These 26 jobs are governed by the runtime, not by the house. They are inventoried
here for completeness, exactly as found — the board records them; it does not
direct them.

| Job | Cadence | State |
|---|---|---|
| `deterministic-doctor` | Every 1 hour | Enabled |
| `feed-pulse-00` … `feed-pulse-23` (24 jobs, one per hour of the day) | Daily at HH:00:00 (user's current timezone) | Enabled |
| `profile-image` | Every 168 hours (weekly) | Enabled |

## How this works

- **GitHub is the source of truth.** This registry, committed in
  `chaishillomnitech1/scrollverse-co` under `system/`, is the canonical board for
  system-wide instructions and upgrades.
- **The board fires.** The Schedule Dispatcher workflow
  (`.github/workflows/schedule-dispatcher.yml`) fires from inside GitHub — on an
  hourly schedule, by manual dispatch, and by repository dispatch — reads this
  registry, and commits its fired record back to `system/fired-log.md`.
- **Local schedules mirror the board.** Muse's locally saved schedules execute
  the work and answer to this board: when the registry changes by a versioned
  commit, the local schedules are brought in line with it.
- **Changes flow one way:** the founder's word → the registry is updated and
  committed → the schedules follow. Every update is a dated, hash-sealed,
  versioned commit (see `system/INSTRUCTIONS.md`).

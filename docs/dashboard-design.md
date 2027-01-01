# Dashboard design notes

Working notes from design discussions. Terms are defined in [CONTEXT.md](../CONTEXT.md).
Last discussed: 2027-01-01. "Quest" replaces "mission".

## Decided

### Ownership

- The dashboard app owns quests, XP, levels and achievements
  ([ADR 0001](adr/0001-dashboard-app-owns-the-game.md)).
- Quests are ticked off directly on the Overview.

### Overview: quests

- Open pop-up quests.
- All daily quests. A ticked one moves to the end of the list (bottom if vertical).
- "Due soon": unfinished weekly, monthly and yearly quests with 2, 7 and 30 days
  or less left.
- An "Up next" section with one weekly, one monthly and one yearly quest: the
  closest to completion by percentage. A pinned quest replaces the default for
  its duration.
- Weekly, monthly and yearly quests leave the Overview once done.

### Overview: layout

Two columns on desktop with vertical lists.

- Left, wider: open pop-up quest, daily quests, Due soon.
- Right: Up next, achievements, expense and workout summaries.

Small screens show one column, left side first. Pop-up and Due soon are hidden when
empty. Quests in Up next can be checked off there.

### Overview: achievements

- The pinned achievement at the top (if any), then the latest unlocked and the two
  closest to unlocking, ranked by percentage complete (ties: fewer steps left).

### Achievement rules

- Built-in achievements track themselves: quests completed (10, 100, 1,000), streaks
  on a daily quest (7, 30, 365 days), level reached (5, 11, 21) and pop-ups
  completed (10, 50).
- The player can add their own, with a name and a target count, recording progress
  with a +1 or a custom amount.
- An unlocked achievement stays unlocked.

### Pins

- A quest pin clears when the quest is completed, closed or its period ends, repeating quests
  included. It does not carry into the next period; the player pins it again.
- The default closest quest then takes the slot.
- An achievement pin clears when it unlocks. It then shows as the latest unlocked,
  and the top slot stays empty until another is pinned.

### Pages

The Dashboard sidebar drop-down holds four pages.

- Overview: tick off today's quests and glance at everything else.
- Quests: current quests grouped as daily, weekly, monthly and yearly; create new ones.
  Done ones stay in their group, marked with a check and the XP earned, and move to
  the end. Below them, a history of past results, newest first (quest, date, done or
  missed, XP gained or lost), showing 30 days with a button to load more. History is
  kept permanently, including closed quests.
- Manage quests: edit or close repeating quests, and edit the pop-up pool.
- Achievements: locked and unlocked, add custom ones and record their progress.

### Quest rules

- Only quests give and cost XP. Reward and penalty are shown on each quest,
  on both the Overview and the Quests page. Achievements show only progress.
- Calendar periods: days end at local midnight, weeks on Sunday, then end of month
  and December 31.
- A quest is repeating or one-off (checkbox at creation).
- Each quest has a target count, set at creation (default 1).
- With a target above 1, the player checks in on each day they did the task.
- At most one check-in per quest per day, so a daily quest's target is always 1 and
  a longer quest's target cannot exceed the days in its period. Revisit if quests
  that need several check-ins a day turn up.
- The app sets XP: the player picks a difficulty (easy, normal, hard), and the reward
  is a random value within a range set by duration and difficulty. The penalty is a
  fixed share of the reward. A difficulty change waits for the next period.
- A repeating quest's XP is rolled anew each period and stays fixed until it ends.
- No guard against rerolling by removing a quest in its grace period and recreating
  it; that is left to the player.
- XP can drop below zero and there is no lowest level: the more XP lost, the lower
  the level.
- Pop-up quests are picked at random by the app from a pool. Missing one costs XP
  even if it was never seen. Notifications may be added later.
- Pop-ups appear about twice a week on random days, never more than one at a time,
  and stay open for 24 hours (not tied to midnight). They give twice the daily range
  for their difficulty, with the usual half penalty. These are to be adjustable
  constants in `dashboard/xp.py`.
- Checking off a quest opens a confirmation dialog where the player confirms they did
  it. Once confirmed it cannot be unticked.
- All or nothing: short of the target at the deadline (even 9 of 10) is a miss.
- When a quest is created about 80% of the way through its period, suggest
  starting it next period.
- Typo fixes apply immediately. Other edits apply from the next period.
- Duration cannot be changed: close the quest and create a new one.
- Close is the only way to end a quest. It is immediate, and an unfinished
  quest loses its penalty XP.
- A new quest can be removed within 15 minutes with no penalty.

### XP table

Reward ranges. The penalty is half the rolled reward.

| Duration | Easy | Normal | Hard |
|---|---|---|---|
| Daily | 8-12 | 16-24 | 24-36 |
| Weekly | 80-120 | 160-240 | 240-360 |
| Monthly | 400-600 | 800-1,200 | 1,200-1,800 |
| Yearly | 4,000-6,000 | 8,000-12,000 | 12,000-18,000 |

Plan: keep the table and penalty share as constants in `dashboard/xp.py` (not yet
written). Roll when a period starts and save the reward and penalty with that
period, so tweaking the table never changes current or past quests.

### Level curve

Level 1 starts at 0 XP. The first step is 500 XP and each later step is 100 XP
more than the one before.

| Level | Total XP |
|---|---|
| 2 | 500 |
| 5 | 2,600 |
| 11 | 9,500 |
| 21 | 29,000 |
| 41 | 98,000 |

Below zero it mirrors: level 0 is -1 to -500, level -1 is -501 to -1,100, and so on.

**To adjust the curve:** plan is two constants in `dashboard/xp.py` (not yet
written), next to the XP table: `LEVEL_STEP_BASE = 500` and
`LEVEL_STEP_GROWTH = 100`. Level is worked out from total XP, not stored, so a
change to the curve re-levels the player at once.

### New-quest form

Opens over the Quests page. No description or categories.

- Name (required).
- Duration: daily (default), weekly, monthly, yearly.
- Difficulty: normal by default; shows the XP range and penalty.
- Target count: default 1, hidden for daily, capped at the days in the period.
- Repeats: off by default.
- Start: this period, switching to next period when little time is left; the player
  can change it.

### Level and XP display

- A block in the sidebar under "Gamify": level, total XP and a progress bar to the
  next level. On small screens the level also shows in the top bar.
- Gaining XP fills the bar and shows a brief "+N XP" message. Levelling up shows a
  larger message the player dismisses.
- On the next visit after missing quests, one summary lists what was missed, the XP
  lost and any levels dropped.

### Access

([ADR 0002](adr/0002-single-login-with-owned-records.md))

- Single-user login with Django's built-in auth; no sign-up page.
- Everything except the portfolio requires it, including the admin.
- Quests, XP and achievements are attached to the user.

### Also confirmed

- Only one achievement can be pinned.
- The player writes the pop-up pool.
- The confirmation dialog applies to every check-in, not only the one that completes
  a quest.
- One-off quests can also be edited and closed on Manage quests.
- A quest created with fewer days left than its target suggests the next period.
- No quest or achievement appears twice on the Overview; the next closest fills
  the slot.

### Done in code

- `TIME_ZONE` comes from the environment, falling back to the machine's zone.

## Open questions

### Deferred until the expense or workout tracker is designed

- What goes in the tracker sidebar drop-downs.
- What the tracker summaries on the Overview show.
- Whether tracker entries ever complete a quest automatically.

### Later

16. Adventure map (backlog in issue #2).

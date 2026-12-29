# Dashboard design notes

Working notes from design discussions. Terms are defined in [CONTEXT.md](../CONTEXT.md).
Last discussed: 2026-12-29.

## Decided

### Ownership

- The dashboard app owns missions, XP, levels and achievements
  ([ADR 0001](adr/0001-dashboard-app-owns-the-game.md)).
- Missions are ticked off directly on the Overview.

### Overview: missions

- Open pop-up missions.
- All daily missions. A ticked one moves to the end of the list (bottom if vertical).
- "Due soon": unfinished weekly, monthly and yearly missions with 2, 7 and 30 days
  or less left.
- A separate section with one weekly, one monthly and one yearly mission: the
  closest to completion by percentage. A pinned mission replaces the default for
  its duration.
- Weekly, monthly and yearly missions leave the Overview once done.

### Overview: achievements

- The pinned achievement at the top (if any), then the latest unlocked and the two
  closest to unlocking, ranked by percentage complete (ties: fewer steps left).

### Pages

- Missions: all current missions, grouped as daily, weekly, monthly and yearly.
- Achievements: all achievements, locked and unlocked.
- A page to edit and close repeating missions.

### Mission rules

- Only missions give and cost XP. Reward and penalty are shown on each mission,
  on both the Overview and the Missions page. Achievements show only progress.
- Calendar periods: days end at local midnight, weeks on Sunday, then end of month
  and December 31.
- A mission is repeating or one-off (checkbox at creation).
- When a mission is created about 80% of the way through its period, suggest
  starting it next period.
- Typo fixes apply immediately. Other edits apply from the next period.
- Duration cannot be changed: close the mission and create a new one.
- Close is the only way to end a mission. It is immediate, and an unfinished
  mission loses its penalty XP.
- A new mission can be removed within 15 minutes with no penalty.

### Done in code

- `TIME_ZONE` comes from the environment, falling back to the machine's zone.

## Assumed, not confirmed

- Only one achievement can be pinned.
- No mission or achievement appears twice on the Overview; the next closest fills
  the slot.
- Editing XP reward or penalty counts as an edit that waits for the next period.

## Open questions

### Display

1. What order do the Overview's sections go in, and are lists vertical or horizontal?
2. Where are level and XP shown, and what does a level-up or XP loss look like?
3. Can a ticked mission be unticked?
4. How do done and missed missions look on the Missions page, and is there a history?
5. Where is a mission created, and what is on the form?

### Missions and XP

6. How is progress logged on longer missions (e.g. gym 3 times a week)?
7. Who sets XP reward and penalty: the player per mission, or fixed by duration?
8. What is the levelling curve, and can XP drop below zero?
9. What triggers a pop-up mission, how long is it open, and who writes them?

### Achievements

10. Which achievements exist, and can the player create their own?
11. What happens to a pinned achievement or mission once it is completed?

### Other pages and apps

12. Which other pages exist, and what goes in each sidebar drop-down?
13. What do the expense and workout trackers show on the Overview?
14. Do tracker entries ever complete a mission automatically?
15. How is access restricted, given the portfolio is public and the app has no login?

### Later

16. Adventure map (backlog in issue #2).

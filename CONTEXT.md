# Gamify

Everyday tasks played as quests in an MMORPG. The portfolio is outside this context.

## Language

**Player**:
The person whose quests, XP, level and achievements these are; Gamify has one.
_Avoid_: User, account

**Dashboard**:
The central app, which owns the game: quests, XP, levels and achievements.

**Overview**:
The Dashboard's main page, where today's quests are ticked off and the rest of Gamify is seen at a glance.
_Avoid_: Dashboard (when meaning the page), home

**Quest**:
A task to be completed within its duration, which gives XP when completed and costs XP when missed.
_Avoid_: Task, mission, chore

**Repeating quest**:
A quest that comes back every period of its duration until it is closed.
_Avoid_: Recurring quest, habit

**One-off quest**:
A quest that exists for a single period only.

**Period**:
The calendar day, week (ending Sunday), month or year that a quest must be completed within.

**Close**:
To end a quest for good, taking effect immediately and costing XP if it is unfinished.
_Avoid_: Delete, archive, cancel

**Grace period**:
The 15 minutes after a quest is created, during which it can be removed with no XP lost.

**Pop-up quest**:
A special event quest that appears unannounced and is open for a limited time.
_Avoid_: Event, side quest

**Target count**:
How many check-ins a quest needs within its period to be completed; 1 unless the player sets it higher.
_Avoid_: Goal, amount

**Check-in**:
The player marking that they did a quest's task on a given day, which counts toward its target count; at most one per quest per day.
_Avoid_: Log, entry

**Due soon**:
Said of an unfinished weekly, monthly or yearly quest with no more than 2, 7 or 30 days left respectively.
_Avoid_: Expiring, urgent

**Pinned quest**:
A weekly, monthly or yearly quest the player has chosen to show on the Overview in place of the closest one of its duration.
_Avoid_: Favourite, tracked quest

**Duration**:
How long a quest's period lasts: daily, weekly, monthly or yearly.
_Avoid_: Timeline, cadence

**XP**:
The points gained by completing quests and lost by missing them, which determine level.
_Avoid_: Points, score

**Level**:
The player's standing, set by total XP; it rises and falls with it and has no lowest value.
_Avoid_: Rank, tier

**Difficulty**:
The player's rating of a quest as easy, normal or hard, which with its duration sets the range its XP reward is drawn from.
_Avoid_: Priority, tier

**Achievement**:
A milestone that starts locked and is unlocked once reached; it neither gives nor costs XP.
_Avoid_: Award, badge

**Built-in achievement**:
An achievement that comes with Gamify and whose progress the app counts itself.

**Custom achievement**:
An achievement the player writes and records progress on by hand.

**Pinned achievement**:
The one achievement the player has starred to keep at the top of the Overview's achievements.
_Avoid_: Favourite, tracked achievement

## Relationships

- The **Dashboard** owns all **Quests** and **Achievements**
- Every **Quest** and **Achievement** belongs to a **Player**
- A **Repeating quest** or **One-off quest** has exactly one **Duration**
- A **Quest** is completed only when its check-ins reach its **Target count**; anything less by the deadline is a miss
- Only **Quests** give or cost **XP**
- At most one **Achievement** is pinned at a time
- At most one weekly, one monthly and one yearly **Quest** can be pinned at a time
- A **Quest**'s **Duration** never changes once it is created

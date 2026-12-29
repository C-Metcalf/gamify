# Gamify

Everyday tasks played as missions in an MMORPG. The portfolio is outside this context.

## Language

**Dashboard**:
The central app, which owns the game: missions, XP, levels and achievements.

**Overview**:
The Dashboard's main page, where today's missions are ticked off and the rest of Gamify is seen at a glance.
_Avoid_: Dashboard (when meaning the page), home

**Mission**:
A task to be completed within its duration, which gives XP when completed and costs XP when missed.
_Avoid_: Task, quest, chore

**Repeating mission**:
A mission that comes back every period of its duration until it is closed.
_Avoid_: Recurring mission, habit

**One-off mission**:
A mission that exists for a single period only.

**Period**:
The calendar day, week (ending Sunday), month or year that a mission must be completed within.

**Close**:
To end a mission for good, taking effect immediately and costing XP if it is unfinished.
_Avoid_: Delete, archive, cancel

**Grace period**:
The 15 minutes after a mission is created, during which it can be removed with no XP lost.

**Pop-up mission**:
A special event mission that appears unannounced and is open for a limited time.
_Avoid_: Event, side quest

**Due soon**:
Said of an unfinished weekly, monthly or yearly mission with no more than 2, 7 or 30 days left respectively.
_Avoid_: Expiring, urgent

**Pinned mission**:
A weekly, monthly or yearly mission the player has chosen to show on the Overview in place of the closest one of its duration.
_Avoid_: Favourite, tracked mission

**Duration**:
How long a mission's period lasts: daily, weekly, monthly or yearly.
_Avoid_: Timeline, cadence

**XP**:
The points gained by completing missions and lost by missing them, which determine level.
_Avoid_: Points, score

**Achievement**:
A milestone that starts locked and is unlocked once reached; it neither gives nor costs XP.
_Avoid_: Award, badge

**Pinned achievement**:
The one achievement the player has starred to keep at the top of the Overview's achievements.
_Avoid_: Favourite, tracked achievement

## Relationships

- The **Dashboard** owns all **Missions** and **Achievements**
- A **Repeating mission** or **One-off mission** has exactly one **Duration**
- Only **Missions** give or cost **XP**
- At most one **Achievement** is pinned at a time
- At most one weekly, one monthly and one yearly **Mission** can be pinned at a time
- A **Mission**'s **Duration** never changes once it is created

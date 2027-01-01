# The dashboard app owns the game

Quests, XP, levels and achievements live in the `dashboard` app rather than in a separate `quests` app, even though the name suggests it only summarises other apps. Quests are ticked off directly on the Overview, and the expense and workout trackers hold only their own records. A separate app would give cleaner boundaries if the game grows large, but adds wiring now; moving models between Django apps later is awkward.

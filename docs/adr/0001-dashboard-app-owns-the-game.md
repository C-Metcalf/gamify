# The dashboard app owns the game

Missions, XP, levels and achievements live in the `dashboard` app rather than in a separate `missions` app, even though the name suggests it only summarises other apps. Missions are ticked off directly on the Overview, and the expense and workout trackers hold only their own records. A separate app would give cleaner boundaries if the game grows large, but adds wiring now; moving models between Django apps later is awkward.

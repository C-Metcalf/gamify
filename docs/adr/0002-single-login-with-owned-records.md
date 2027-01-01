# Single-user login, with records owned by the user

Gamify is used by one person, with no sign-up page, and everything except the portfolio sits behind Django's login. Game data is still attached to that user rather than being global, because adding an owner to existing records later would mean reworking every table, while doing it from the start costs little.

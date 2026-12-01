# Pull-up Board

Browser pull-up counter: webcam pose tracking counts reps, face recognition attributes them.
Live at https://vabalass.github.io/pullup-counter/

## Develop (Mac)

```
python3 -m http.server 8000   # open http://localhost:8000
```

Deploy = push to `main`. Open kiosks reload within ~60 s, only when no set is running.

## Kiosk (Windows laptop)

1. Install Chrome.
2. Copy `dell/start-kiosk.bat` to the laptop, press Win+R, type `shell:startup`, put a shortcut to it there.
3. Run it once, allow camera access (kept in its own `PullupKiosk` profile).
4. Settings → System → Power: screen and sleep "Never" when plugged in.
5. Optional: Chrome Remote Desktop for remote access.

## Results in Google Sheets

1. New Google Sheet → Extensions → Apps Script → paste `sheet/Code.gs` → save.
2. Deploy → New deployment → type Web app; Execute as: Me; Who has access: Anyone → Deploy → copy URL.
3. On the kiosk: Manage → Google Sheet → paste URL → Save.

Sets go to the "Sets" tab; leaderboard reads from it. Fix mistakes by editing rows.
Face samples stay in the browser only. Back them up with Export JSON.

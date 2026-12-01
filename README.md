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

Data (people, face samples, sets) lives in that browser's localStorage. Back up with Export JSON.

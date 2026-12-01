@echo off
rem Opens the pull-up counter full screen in its own Chrome profile. Exit with Alt+F4.
start "" "C:\Program Files\Google\Chrome\Application\chrome.exe" ^
  --kiosk ^
  --user-data-dir="%LOCALAPPDATA%\PullupKiosk" ^
  --no-first-run ^
  --disable-session-crashed-bubble ^
  --autoplay-policy=no-user-gesture-required ^
  https://vabalass.github.io/pullup-counter/

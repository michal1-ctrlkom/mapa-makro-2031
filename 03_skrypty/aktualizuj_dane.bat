@echo off
rem NARZEDZIE: aktualizuj_dane (mapa-makro-2031)
rem CO ROBI:   dwuklik = pobiera swieze dane, przelicza sygnaly scenariuszy (signals.js) i Trending News (media.js),
rem            potem sprawdza mape walidatorem
rem URUCHOM:   dwuklik w Eksploratorze (ok. 4-5 min); publikacja potem przez git albo popros Claude'a
rem ZALEZY:    python, node, curl, internet
chcp 65001 >nul
cd /d "%~dp0"
echo === Sygnaly (FRED, Eurostat, Kalshi) ===
python sygnaly.py || goto blad
echo.
echo === Trending News (Wikipedia) ===
python media.py || goto blad
echo.
node validate.js || goto blad
echo.
echo Gotowe. Opublikuj: git add 03_skrypty/signals.js 03_skrypty/media.js ^&^& git commit -m "Dane: pomiar" ^&^& git push
pause
exit /b 0
:blad
echo.
echo Cos poszlo nie tak - przeczytaj komunikat wyzej (najczesciej brak internetu albo przerwa po stronie FRED / Wikipedii). Mozesz sprobowac ponownie.
pause
exit /b 1

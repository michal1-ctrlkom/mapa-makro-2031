@echo off
rem NARZEDZIE: aktualizuj_sygnaly (mapa-makro-2031)
rem CO ROBI:   dwuklik = pobiera swieze dane, przelicza sygnaly scenariuszy (signals.js) i sprawdza mape walidatorem
rem URUCHOM:   dwuklik w Eksploratorze; publikacja potem przez git (commit + push na main) albo popros Claude'a
rem ZALEZY:    python, node, curl, internet
chcp 65001 >nul
cd /d "%~dp0"
python sygnaly.py || goto blad
echo.
node validate.js || goto blad
echo.
echo Gotowe. Sprawdz zmiany i opublikuj: git add 03_skrypty/signals.js ^&^& git commit -m "Sygnaly: pomiar" ^&^& git push
pause
exit /b 0
:blad
echo.
echo Cos poszlo nie tak - przeczytaj komunikat wyzej (najczesciej brak internetu albo przerwa w FRED). Mozesz sprobowac ponownie.
pause
exit /b 1

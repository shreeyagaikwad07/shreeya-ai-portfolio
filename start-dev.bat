@echo off
echo Starting Shreeya's AI Portfolio Website...
echo Checking if port 3000 is available...

netstat -an | find "LISTENING" | find ":3000" > nul
if %errorlevel% == 0 (
    echo Port 3000 is in use, killing existing processes...
    for /f "tokens=5" %%a in ('netstat -aon ^| find ":3000" ^| find "LISTENING"') do (
        echo Killing process %%a
        taskkill /f /pid %%a > nul 2>&1
    )
    timeout /t 2 > nul
)

echo Starting development server on port 3000...
cd /d "%~dp0"
npm run dev

pause
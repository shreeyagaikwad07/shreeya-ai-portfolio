@echo off
echo Stopping all development servers...

echo Killing processes on port 3000...
for /f "tokens=5" %%a in ('netstat -aon ^| find ":3000" ^| find "LISTENING"') do (
    echo Killing process %%a
    taskkill /f /pid %%a > nul 2>&1
)

echo Killing processes on port 3001...
for /f "tokens=5" %%a in ('netstat -aon ^| find ":3001" ^| find "LISTENING"') do (
    echo Killing process %%a
    taskkill /f /pid %%a > nul 2>&1
)

echo Killing processes on port 3002...
for /f "tokens=5" %%a in ('netstat -aon ^| find ":3002" ^| find "LISTENING"') do (
    echo Killing process %%a
    taskkill /f /pid %%a > nul 2>&1
)

echo Killing any remaining Node.js processes...
taskkill /f /im node.exe > nul 2>&1

echo All development servers stopped.
timeout /t 2 > nul
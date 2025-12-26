@echo off
echo.
echo ============================================================
echo   MathSolverAgent - Starting Server
echo   Day 66 of #100DaysOfAI-Agents
echo ============================================================
echo.

:: Check if virtual environment exists
if not exist "venv" (
    echo ERROR: Virtual environment not found.
    echo Please run install.bat first.
    pause
    exit /b 1
)

:: Activate virtual environment
echo Activating virtual environment...
call venv\Scripts\activate.bat

:: Check if .env file exists
if not exist ".env" (
    echo WARNING: .env file not found.
    echo Creating default .env file...
    echo GEMINI_API_KEY=your_gemini_api_key_here> .env
    echo DEBUG=True>> .env
    echo.
    echo Please edit .env file and add your GEMINI_API_KEY
    echo Get your API key from: https://aistudio.google.com/app/apikey
    pause
    exit /b 1
)

:: Check if GEMINI_API_KEY is set
findstr /C:"your_gemini_api_key_here" .env >nul 2>&1
if not errorlevel 1 (
    echo.
    echo WARNING: GEMINI_API_KEY is not configured!
    echo Please edit .env file and add your actual API key.
    echo Get your API key from: https://aistudio.google.com/app/apikey
    echo.
    pause
    exit /b 1
)

echo.
echo Starting MathSolverAgent server...
echo.
echo   Web UI:     http://localhost:8000
echo   API Docs:   http://localhost:8000/docs
echo.
echo Press Ctrl+C to stop the server.
echo ============================================================
echo.

:: Start the server
python main.py

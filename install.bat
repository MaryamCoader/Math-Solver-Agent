@echo off
setlocal enabledelayedexpansion

echo.
echo ============================================================
echo   MathSolverAgent - Installation Script
echo   Day 66 of #100DaysOfAI-Agents
echo ============================================================
echo.

:: Check Python installation
echo [1/7] Checking Python installation...
python --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Python is not installed or not in PATH.
    echo Please install Python 3.8+ from https://python.org
    pause
    exit /b 1
)
python --version
echo Python found!
echo.

:: Create virtual environment
echo [2/7] Creating Python virtual environment...
if not exist "venv" (
    python -m venv venv
    echo Virtual environment created!
) else (
    echo Virtual environment already exists.
)
echo.

:: Activate virtual environment and install dependencies
echo [3/7] Installing Python dependencies...
call venv\Scripts\activate.bat
pip install --upgrade pip >nul 2>&1
pip install -r requirements.txt
echo Python dependencies installed!
echo.

:: Check Node.js installation
echo [4/7] Checking Node.js installation...
node --version >nul 2>&1
if errorlevel 1 (
    echo WARNING: Node.js is not installed.
    echo Please install Node.js from https://nodejs.org
    echo Frontend will not be built.
    goto :skip_frontend
)
node --version
echo Node.js found!
echo.

:: Install frontend dependencies
echo [5/7] Installing frontend dependencies...
if exist "mathmate-ui" (
    cd mathmate-ui
    call npm install
    echo Frontend dependencies installed!
    echo.

    :: Build frontend
    echo [6/7] Building frontend application...
    call npm run build
    echo Frontend built successfully!
    cd ..
    echo.

    :: Copy build files to static directory
    echo [7/7] Copying frontend build to static directory...
    if not exist "static\assets" mkdir static\assets
    xcopy /E /I /Y mathmate-ui\dist\* static\assets\ >nul
    echo Frontend files copied to static/assets!
) else (
    echo WARNING: mathmate-ui directory not found.
    echo Frontend will not be built.
)

:skip_frontend

:: Create .env file if it doesn't exist
if not exist ".env" (
    echo.
    echo Creating .env file template...
    echo GEMINI_API_KEY=your_gemini_api_key_here> .env
    echo DEBUG=True>> .env
    echo HOST=0.0.0.0>> .env
    echo PORT=8000>> .env
    echo MODEL_NAME=gemini-1.5-flash>> .env
    echo .env file created!
)

:: Verify imports
echo.
echo Verifying Python imports...
python -c "from config import settings; from math_agent import MathSolverAgent; print('All imports successful!')"

echo.
echo ============================================================
echo   Installation Complete!
echo ============================================================
echo.
echo Next steps:
echo   1. Edit .env file and add your GEMINI_API_KEY
echo   2. Run start.bat to launch the application
echo   3. Open http://localhost:8000 in your browser
echo.
echo Get your API key from: https://aistudio.google.com/app/apikey
echo.
pause

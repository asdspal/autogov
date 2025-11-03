@echo off
echo Installing frontend dependencies...
npm install
if %errorlevel% neq 0 (
    echo Error installing dependencies
    exit /b %errorlevel%
)

echo Building the project...
npm run build
if %errorlevel% neq 0 (
    echo Error building project
    exit /b %errorlevel%
)

echo Frontend setup complete! You can now run 'npm run dev' to start the development server.
pause
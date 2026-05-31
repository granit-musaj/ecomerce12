$root = $PSScriptRoot

Start-Process powershell -ArgumentList "-NoExit", "-Command", "Set-Location '$root\server'; npm run dev"
Start-Sleep -Seconds 2
Start-Process powershell -ArgumentList "-NoExit", "-Command", "Set-Location '$root\client'; `$env:BROWSER='none'; npm start"

Write-Host "Backend: http://localhost:5000"
Write-Host "Frontend: http://localhost:3000"

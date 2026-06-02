# Nis G-shop në background — funksionon edhe pas mbylljes së Cursor-it.
# Përdorim: powershell -ExecutionPolicy Bypass -File .\scripts\start-persistent-shop.ps1

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$runDir = Join-Path $root '.run'
$logDir = Join-Path $runDir 'logs'
$pidFile = Join-Path $runDir 'shop-pids.json'

New-Item -ItemType Directory -Force -Path $logDir | Out-Null

function Test-PortListening([int]$Port) {
  return [bool](Get-NetTCPConnection -LocalPort $Port -State Listen -ErrorAction SilentlyContinue | Select-Object -First 1)
}

if ((Test-Path $pidFile) -and (Test-PortListening 3000) -and (Test-PortListening 5000)) {
  Write-Host 'G-shop tashmë po punon.'
  if (Test-Path (Join-Path $runDir 'shop-url.txt')) {
    Get-Content (Join-Path $runDir 'shop-url.txt')
  }
  exit 0
}

Write-Host 'Duke nisur serverin (5000)...'
$serverProc = Start-Process powershell -PassThru -WindowStyle Hidden -ArgumentList @(
  '-NoProfile', '-ExecutionPolicy', 'Bypass', '-Command',
  "Set-Location '$root\server'; npm run dev *> '$logDir\server.log'"
)

Start-Sleep -Seconds 3

Write-Host 'Duke nisur klientin (3000)...'
$clientProc = Start-Process powershell -PassThru -WindowStyle Hidden -ArgumentList @(
  '-NoProfile', '-ExecutionPolicy', 'Bypass', '-Command',
  "Set-Location '$root\client'; `$env:BROWSER='none'; npm start *> '$logDir\client.log'"
)

Write-Host 'Duke pritur që React të ngarkohet (deri ~90s)...'
$ready = $false
for ($i = 0; $i -lt 45; $i++) {
  if (Test-PortListening 3000) { $ready = $true; break }
  Start-Sleep -Seconds 2
}
if (-not $ready) {
  Write-Warning 'Porti 3000 nuk u hap ende. Kontrollo .run/logs/client.log'
}

Write-Host 'Duke hapur tunnel publik (loca.lt)...'
$tunnelProc = Start-Process powershell -PassThru -WindowStyle Hidden -ArgumentList @(
  '-NoProfile', '-ExecutionPolicy', 'Bypass', '-Command',
  "Set-Location '$root\client'; npx localtunnel --port 3000 --subdomain gshop-ecommerce *> '$logDir\tunnel.log'"
)

Start-Sleep -Seconds 6
$url = 'https://gshop-ecommerce.loca.lt'
$url | Set-Content (Join-Path $runDir 'shop-url.txt') -Encoding utf8

@{
  serverPid = $serverProc.Id
  clientPid = $clientProc.Id
  tunnelPid = $tunnelProc.Id
  startedAt = (Get-Date).ToString('o')
  url = $url
} | ConvertTo-Json | Set-Content $pidFile -Encoding utf8

Write-Host ''
Write-Host 'G-shop u nis në background.'
Write-Host "Lokal:  http://localhost:3000"
Write-Host "Telefon: $url"
Write-Host '(Herën e parë te loca.lt vendos IP-në që të shfaqet, pastaj Continue.)'
Write-Host ''
Write-Host 'Për ta ndalur: powershell -ExecutionPolicy Bypass -File .\scripts\stop-persistent-shop.ps1'

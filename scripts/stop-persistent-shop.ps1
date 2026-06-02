# Ndalon proceset e G-shop që u nisën me start-persistent-shop.ps1

$root = Split-Path -Parent $PSScriptRoot
$pidFile = Join-Path $root '.run\shop-pids.json'

if (-not (Test-Path $pidFile)) {
  Write-Host 'Nuk ka proces të regjistruar.'
  exit 0
}

$data = Get-Content $pidFile -Raw | ConvertFrom-Json
foreach ($name in @('tunnelPid', 'clientPid', 'serverPid')) {
  $id = $data.$name
  if ($id) {
    Stop-Process -Id $id -Force -ErrorAction SilentlyContinue
  }
}

Remove-Item $pidFile -Force -ErrorAction SilentlyContinue
Remove-Item (Join-Path $root '.run\shop-url.txt') -Force -ErrorAction SilentlyContinue
Write-Host 'G-shop u ndal.'

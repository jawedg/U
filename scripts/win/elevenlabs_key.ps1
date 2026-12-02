# Speichert den ElevenLabs-API-Schlüssel als Windows-Umgebungsvariable ELEVENLABS_API_KEY (nur für dieses Benutzerkonto).
# Eingabe verdeckt; der Schlüssel wird nie angezeigt und nicht ins Projekt geschrieben. Vorher kurze Prüfung bei ElevenLabs.
# Start (PowerShell):  powershell -NoProfile -ExecutionPolicy Bypass -File "C:\Qissah TT\scripts\win\elevenlabs_key.ps1"
$ErrorActionPreference = 'Stop'
Write-Host ''
Write-Host 'ElevenLabs-API-Schlüssel einfügen (Rechtsklick oder Strg+V), dann Enter.' -ForegroundColor Cyan
Write-Host 'Die Eingabe bleibt unsichtbar (es erscheinen nur Sternchen).'
$sec = Read-Host -AsSecureString 'Schlüssel'
$b = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($sec)
try { $key = ([Runtime.InteropServices.Marshal]::PtrToStringBSTR($b)).Trim() } finally { [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($b) }
if (-not $key) { Write-Host 'Nichts eingegeben – abgebrochen.' -ForegroundColor Yellow; exit 1 }
if (-not $key.StartsWith('sk_')) {
  Write-Host ''
  Write-Host 'Das ist kein API-Schlüssel – echte Schlüssel beginnen mit „sk_“.' -ForegroundColor Red
  Write-Host 'Vermutlich wurde die Schlüssel-ID aus der Liste kopiert. Der Schlüssel selbst wird nur EINMAL angezeigt,'
  Write-Host 'direkt beim Erstellen: ElevenLabs → Developers → API Keys → Create (oder beim alten Schlüssel „Rotate“),'
  Write-Host 'dann sofort kopieren und dieses Skript nochmal starten. Es wurde nichts gespeichert.'
  exit 1
}

Write-Host 'Prüfe den Schlüssel bei ElevenLabs …'
$ok = $false; $netfail = $false; $note = ''
try {
  $r = Invoke-RestMethod -Uri 'https://api.elevenlabs.io/v1/user/subscription' -Headers @{ 'xi-api-key' = $key } -TimeoutSec 30
  $ok = $true
  $note = "Tarif: $($r.tier) · Credits in diesem Monat: $($r.character_count) von $($r.character_limit) verbraucht"
} catch {
  $status = ''; $code = ''
  try { $det = ($_.ErrorDetails.Message | ConvertFrom-Json).detail; $status = [string]$det.status; $code = [string]$det.code } catch {}
  if ($status -eq 'missing_permissions') {
    $ok = $true
    $note = 'Schlüssel gültig. (Ihm fehlt das Recht „User lesen“ – Credits-Anzeige geht nicht, Sprachausgabe schon.)'
  } elseif ($code -eq 'invalid_api_key' -or $status -in @('invalid_api_key', 'unauthorized', 'api_key_id_used_as_api_key')) {
    $note = 'ElevenLabs sagt: Dieser Schlüssel ist ungültig. Es wurde nichts gespeichert – bitte neu kopieren und nochmal starten.'
  } elseif ($_.Exception.Response) {
    $note = "ElevenLabs lehnt den Schlüssel ab (HTTP $([int]$_.Exception.Response.StatusCode)). Es wurde nichts gespeichert."
  } else {
    $netfail = $true
    $note = "Prüfung nicht möglich ($($_.Exception.Message)) – Schlüssel wird trotzdem gespeichert."
  }
}

if ($ok -or $netfail) {
  [Environment]::SetEnvironmentVariable('ELEVENLABS_API_KEY', $key, 'User')
  $env:ELEVENLABS_API_KEY = $key
  Write-Host ''
  Write-Host 'Gespeichert als ELEVENLABS_API_KEY.' -ForegroundColor Green
  Write-Host $note
  Write-Host 'Neu geöffnete Fenster (PowerShell, Git Bash) kennen ihn ab jetzt automatisch.'
  exit 0
} else {
  Write-Host ''
  Write-Host $note -ForegroundColor Red
  exit 1
}

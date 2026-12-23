# Prüft den ganzen Lernpfad: abgeleitete Dateien, Aufgaben, Seiten, Bedienung, Vokabeltrainer, Lernstand-Sicherung, Datenschutz.
# Aufruf (Windows PowerShell, Edge muss installiert sein):
#   powershell -ExecutionPolicy Bypass -File tests\test.ps1
#   ... -Nur aufgaben,datenschutz     nur diese Prüfungen
#   ... -Wiederholungen 50            weniger Aufgaben je Generator (schneller; Standard 200)
#   ... -Ausfuehrlich                 auch erfolgreiche Zeilen anzeigen
# Rückgabewert 0 = alles in Ordnung, 1 = mindestens ein Fehler.
param([string[]]$Nur = @(), [int]$Wiederholungen = 200, [switch]$Ausfuehrlich)
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$utf8 = New-Object System.Text.UTF8Encoding($false)
Add-Type -AssemblyName System.Web
[Console]::OutputEncoding = $utf8
$tmpRoot = Join-Path ([IO.Path]::GetTempPath()) ('lernpfad-test-' + [guid]::NewGuid().ToString('N').Substring(0, 8))
New-Item -ItemType Directory -Force $tmpRoot | Out-Null

$edge = @("${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe", "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe") | Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $edge) { Write-Host 'Microsoft Edge wurde nicht gefunden.' -ForegroundColor Red; exit 1 }

$faecher = 'mathe', 'physik', 'chemie', 'biologie', 'englisch', 'geographie', 'geschichte'
function Titel($f) { $f.Substring(0, 1).ToUpper() + $f.Substring(1) }
$fehler = 0; $geprueft = 0

$Nur = @($Nur | ForEach-Object { $_ -split ',' } | Where-Object { $_ })
function Wollen($name) { return ($Nur.Count -eq 0) -or ($Nur -contains $name) }
function Js($name) { [IO.File]::ReadAllText((Join-Path $root "tests\js\$name.js"), $utf8) }

# Eine Seite im unsichtbaren Edge laden, Testskript einschleusen, Ergebnis aus <pre id="testout"> lesen
function Lauf($suite, $quelle, [switch]$Seed) {
  $pfad = Join-Path $root $quelle
  $html = [IO.File]::ReadAllText($pfad, $utf8)
  $kopf = '<script>window.TEST_N=' + $Wiederholungen + ';</script><script>' + (Js '_lib') + '</script>'
  $html = ([regex]'<head[^>]*>').Replace($html, [Text.RegularExpressions.MatchEvaluator]{ param($m) $m.Value + $kopf }, 1)
  if ($Seed) {
    $seedSkript = '<script>' + (Js '_seed') + '</script>'
    $i = $html.IndexOf('// Oberfläche für alle Fächer')
    if ($i -ge 0) { $i = $html.LastIndexOf('<script', $i) } else { $i = $html.IndexOf('<script src="../gemeinsam/app.js"') }
    if ($i -lt 0) { throw "app.js nicht gefunden in $quelle" }
    $html = $html.Insert($i, $seedSkript)
  }
  $z = $html.LastIndexOf('</body>')
  $html = $html.Insert($z, '<script>' + (Js $suite) + '</script>')
  $tmp = Join-Path (Split-Path -Parent $pfad) ('_test_' + $suite + '.html')
  [IO.File]::WriteAllText($tmp, $html, $utf8)
  $out = Join-Path $tmpRoot ('out' + [guid]::NewGuid().ToString('N').Substring(0, 6) + '.txt'); $prof = Join-Path $tmpRoot ('p' + [guid]::NewGuid().ToString('N').Substring(0, 6))
  try {
    $url = ([Uri]$tmp).AbsoluteUri
    $args = @('--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check', "--user-data-dir=$prof", '--window-size=1280,1600', '--virtual-time-budget=900000', '--dump-dom', $url)
    $p = Start-Process -FilePath $edge -ArgumentList $args -RedirectStandardOutput $out -RedirectStandardError ($out + '.err') -PassThru -WindowStyle Hidden
    if (-not $p.WaitForExit(600000)) { try { $p.Kill() } catch {}; return @('FEHLER Zeitüberschreitung (10 Minuten)') }
    $dom = $null
    for ($v = 0; $v -lt 40 -and $null -eq $dom; $v++) { try { $dom = [IO.File]::ReadAllText($out, $utf8) } catch { Start-Sleep -Milliseconds 500 } }
    if ($null -eq $dom) { return @('FEHLER Ausgabe von Edge nicht lesbar') }
  } finally { Remove-Item $tmp -ErrorAction SilentlyContinue; Remove-Item $prof -Recurse -Force -ErrorAction SilentlyContinue }
  $m = [regex]::Match($dom, '<pre id="testout">(.*?)</pre>', 'Singleline')
  if (-not $m.Success) { return @('FEHLER Der Test hat kein Ergebnis geliefert (Skriptfehler beim Laden?)') }
  return @([Web.HttpUtility]::HtmlDecode($m.Groups[1].Value) -split "`r?`n" | Where-Object { $_ })
}

function Zeige($titel, $zeilen) {
  $bad = @($zeilen | Where-Object { $_ -like 'FEHLER*' })
  $script:geprueft += @($zeilen | Where-Object { $_ -like 'OK*' -or $_ -like 'FEHLER*' }).Count
  $script:fehler += $bad.Count
  if ($bad.Count) { Write-Host ("  [FEHLER] $titel  ($($bad.Count))") -ForegroundColor Red; $bad | Select-Object -First 30 | ForEach-Object { Write-Host "           $_" -ForegroundColor Red } }
  else { Write-Host "  [ok]     $titel  ($(@($zeilen | Where-Object { $_ -like 'OK*' }).Count) Prüfungen)" -ForegroundColor Green }
  if ($Ausfuehrlich) { $zeilen | Where-Object { $_ -notlike 'FEHLER*' } | ForEach-Object { Write-Host "           $_" -ForegroundColor DarkGray } }
}

try {
  if (Wollen 'build') {
    Write-Host 'Abgeleitete Dateien (build.ps1 -Check)'
    $r = & powershell -NoProfile -ExecutionPolicy Bypass -File (Join-Path $root 'build.ps1') -Check 2>&1 | Out-String
    if ($LASTEXITCODE -eq 0) { Zeige 'Einzeldateien, Fach-Startseiten, Schrift-CSS, Cache-Version aktuell' @('OK aktuell') }
    else { Zeige 'build.ps1 -Check' @('FEHLER Abgeleitete Dateien sind veraltet – bitte build.ps1 ausführen', $r.Trim()) }
  }
  if (Wollen 'statisch') {
    Write-Host 'Statische Prüfung aller Seiten'
    $z = @()
    Get-ChildItem $root -Recurse -Filter *.html | Where-Object { $_.FullName -notmatch '\\(share|tests|\.git)\\' -and $_.Name -notlike '_test_*' -and $_.Name -ne 'fach-vorlage.html' } | ForEach-Object {
      $t = [IO.File]::ReadAllText($_.FullName, $utf8); $n = $_.FullName.Substring($root.Length + 1)
      if ($t -notmatch 'http-equiv="Content-Security-Policy"') { $z += "FEHLER ${n}: keine Sicherheitsregel (CSP)" }
      if ($t -match '<(?:link|script|img|iframe)\b[^>]*\b(?:src|href)="(?:https?:)?//') { $z += "FEHLER ${n}: lädt von einer fremden Adresse" }
      if ($t -match 'fonts\.googleapis|fonts\.gstatic') { $z += "FEHLER ${n}: Google Fonts" }
      if ($t -match '<a\b[^>]*href="https?://[^>]*>' ) { foreach ($a in [regex]::Matches($t, '<a\b[^>]*href="https?://[^>]*>')) { if ($a.Value -notmatch 'noopener' -or $a.Value -notmatch 'noreferrer') { $z += "FEHLER ${n}: externer Link ohne noopener noreferrer" } } }
      $z += "OK     $n"
    }
    Zeige 'CSP, keine Fremdadressen, sichere Links' $z
  }
  if (Wollen 'aufgaben') {
    Write-Host "Aufgaben ($Wiederholungen je Generator)"
    foreach ($f in $faecher) { Zeige (Titel $f) (Lauf 'aufgaben' "$f\$(Titel $f)-Lernpfad.html") }
  }
  if (Wollen 'seiten') {
    Write-Host 'Seiten, Stufen, Arbeitsblatt, Fehlerheft, Fortschritt'
    foreach ($f in $faecher) { Zeige (Titel $f) (Lauf 'seiten' "$f\$(Titel $f)-Lernpfad.html" -Seed) }
  }
  if (Wollen 'bedienung') {
    Write-Host 'Bedienung (Karten, Zahlenstrahl, Winkel, Lesehilfe)'
    Zeige 'Mathe' (Lauf 'bedienung' 'mathe\Mathe-Lernpfad.html')
  }
  if (Wollen 'sicherung') {
    Write-Host 'Lernstand sichern und einlesen'
    foreach ($f in $faecher) { Zeige (Titel $f) (Lauf 'sicherung' "$f\$(Titel $f)-Lernpfad.html" -Seed) }
  }
  if (Wollen 'vokabeln') {
    Write-Host 'Vokabeltrainer: bösartige Wortliste'
    Zeige 'Englisch' (Lauf 'vokabeln' 'englisch\Englisch-Lernpfad.html')
  }
  if (Wollen 'datenschutz') {
    Write-Host 'Datenschutz zur Laufzeit'
    foreach ($f in $faecher) { Zeige "$(Titel $f) (Einzeldatei)" (Lauf 'datenschutz' "$f\$(Titel $f)-Lernpfad.html") }
    foreach ($f in $faecher) { Zeige "$(Titel $f) (Ordner)" (Lauf 'datenschutz' "$f\index.html") }
    Zeige 'Zugangsseite' (Lauf 'datenschutz' 'index.html')
  }
  if (Wollen 'ordner') {
    Write-Host 'Ordner-Version und Zugangsseite'
    foreach ($f in $faecher) { Zeige "$(Titel $f)" (Lauf 'ordner' "$f\index.html") }
    Zeige 'Zugangsseite' (Lauf 'ordner' 'index.html')
  }
} finally { Remove-Item $tmpRoot -Recurse -Force -ErrorAction SilentlyContinue; Get-ChildItem $root -Recurse -Filter '_test_*.html' -ErrorAction SilentlyContinue | Remove-Item -ErrorAction SilentlyContinue }

Write-Host ''
if ($fehler) { Write-Host "$fehler Fehler bei $geprueft Prüfungen." -ForegroundColor Red; exit 1 }
Write-Host "Alles in Ordnung: $geprueft Prüfungen bestanden." -ForegroundColor Green

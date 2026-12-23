# Baut alles Abgeleitete aus den Quelltexten:
#   - gemeinsam/schrift.css und schrift-hand.css (Schriften eingebettet)
#   - <fach>/index.html aus gemeinsam/fach-vorlage.html und <fach>/seite.json
#   - <fach>/<Fach>-Lernpfad.html: eine einzige Datei je Fach (CSS und JS eingebettet), läuft offline per Doppelklick
#   - sw.js: Cache-Version aus einem Hash aller ausgelieferten Dateien (kein Hochzählen von Hand)
# Aufruf:           powershell -ExecutionPolicy Bypass -File build.ps1
# Nur prüfen:       powershell -ExecutionPolicy Bypass -File build.ps1 -Check   (schreibt nichts, Ende mit Fehler, wenn etwas veraltet ist)
# Start für alle Fächer: index.html
param([switch]$Check)
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$enc = New-Object System.Text.UTF8Encoding($false)
$script:veraltet = @()
$script:hashInput = New-Object System.Text.StringBuilder

function Read-Text($path) { ([IO.File]::ReadAllText($path, $enc)) -replace "`r`n", "`n" }
# Schreibt eine abgeleitete Datei (nur wenn sich der Inhalt ändert); im Prüfmodus wird nur verglichen
function Save-Out($path, $content) {
  $rel = $path.Substring($root.Length + 1)
  $new = $content -replace "`r`n", "`n"
  $old = if (Test-Path $path) { Read-Text $path } else { $null }
  if ($old -ceq $new) { Write-Output ("  aktuell:   {0}" -f $rel); return }
  if ($Check) { $script:veraltet += $rel; Write-Output ("  VERALTET:  {0}" -f $rel); return }
  [IO.File]::WriteAllText($path, $new, $enc)
  Write-Output ("  geschrieben: {0} ({1:N0} KB)" -f $rel, ($new.Length / 1KB))
}

# Schriften lokal einbetten (Datenschutz: nichts wird von Google Fonts oder anderen Servern geladen)
$sdir = Join-Path $root 'gemeinsam\schrift'
function New-FontCss($faces) {
  $css = "/* Wird von build.ps1 erzeugt - nicht von Hand aendern. Schriften: gemeinsam/schrift/ (SIL Open Font License 1.1) */`n"
  foreach ($f in $faces) {
    $b64 = [Convert]::ToBase64String([IO.File]::ReadAllBytes((Join-Path $sdir $f.file)))
    $css += "@font-face{font-family:'$($f.name)';font-style:normal;font-weight:$($f.weight);font-display:swap;src:url(data:font/woff2;base64,$b64) format('woff2')}`n"
  }
  $css
}
$cssCache = @{
  'schrift.css'      = New-FontCss @(@{ name = 'Lexend'; file = 'lexend.woff2'; weight = '400 700' })
  'schrift-hand.css' = New-FontCss @(@{ name = 'Caveat'; file = 'caveat.woff2'; weight = '600' })
}
Write-Output 'Schriften:'
foreach ($k in $cssCache.Keys) { Save-Out (Join-Path $root "gemeinsam\$k") $cssCache[$k] }

$faecher = @(@{ dir = 'mathe'; out = 'Mathe-Lernpfad.html' }, @{ dir = 'physik'; out = 'Physik-Lernpfad.html' }, @{ dir = 'chemie'; out = 'Chemie-Lernpfad.html' }, @{ dir = 'biologie'; out = 'Biologie-Lernpfad.html' }, @{ dir = 'englisch'; out = 'Englisch-Lernpfad.html' }, @{ dir = 'geographie'; out = 'Geographie-Lernpfad.html' }, @{ dir = 'geschichte'; out = 'Geschichte-Lernpfad.html' })
$vorlage = Read-Text (Join-Path $root 'gemeinsam\fach-vorlage.html')
foreach ($f in $faecher) {
  $dir = Join-Path $root $f.dir
  Write-Output ("{0}:" -f $f.dir)
  # 1) Seite des Fachs aus Vorlage und seite.json (für die Ordner-Version)
  $cfg = (Read-Text (Join-Path $dir 'seite.json')) | ConvertFrom-Json
  $nav = ''; foreach ($n in @($cfg.navExtra)) { if ($n) { $nav += "      <a href=""$($n.href)"">$($n.text)</a>`n" } }
  $sk = ''; foreach ($s in @($cfg.skripte)) { $sk += "<script src=""$s""></script>`n" }
  $page = $vorlage.Replace('{{FACH_ATTR}}', $(if ($cfg.dataFach) { " data-fach=""$($cfg.dataFach)""" } else { '' })).Replace('{{TITEL}}', $cfg.titel).Replace('{{MARKE}}', $cfg.marke).Replace('{{BESCHREIBUNG}}', $cfg.beschreibung).Replace('{{THEMECOLOR}}', $cfg.themeColor).Replace('{{NAV_EXTRA}}', $nav).Replace('{{SKRIPTE}}', $sk)
  if ($page -match '\{\{') { throw "$($f.dir): Platzhalter in der Vorlage nicht ersetzt: $($Matches[0])" }
  Save-Out (Join-Path $dir 'index.html') $page
  # 2) Einzeldatei: CSS und JS einbetten
  $html = [regex]::Replace($page, '<link rel="stylesheet" href="([^"]+\.css)">', {
    param($m) $name = Split-Path -Leaf $m.Groups[1].Value
    $css = if ($cssCache.ContainsKey($name)) { $cssCache[$name] } else { Read-Text (Join-Path $dir $m.Groups[1].Value) }
    "<style>`n$css`n</style>" })
  $html = [regex]::Replace($html, '<script src="([^"]+\.js)"></script>', {
    param($m) $p = Join-Path $dir $m.Groups[1].Value; $js = Read-Text $p
    if ($js -match '</script') { throw "$p enthält '</script' und kann nicht eingebettet werden." }
    "<script>`n$js`n</script>" })
  # Tablet-/App-Verweise gelten nur für die gehostete Version
  $html = $html -replace '<link rel="manifest"[^>]*>\r?\n', '' -replace '<link rel="apple-touch-icon"[^>]*>\r?\n', ''
  if ($html -match '<script src=|<link rel="stylesheet"') { throw "$($f.dir): Nicht alle Dateien wurden eingebettet." }
  # Datenschutz-Prüfung: Die fertige Datei darf nichts von fremden Servern laden
  if ($html -match '<(link|script|img|iframe)[^>]+(href|src)="(https?:)?//') { throw "$($f.dir): Die Datei lädt etwas aus dem Internet: $($Matches[0])" }
  if ($html -match 'fonts\.(googleapis|gstatic)\.com') { throw "$($f.dir): Verweis auf Google Fonts gefunden." }
  if ($html -notmatch 'Content-Security-Policy') { throw "$($f.dir): Die Sicherheitsregel (Content-Security-Policy) fehlt in der Vorlage." }
  Save-Out (Join-Path $dir $f.out) $html
  [void]$script:hashInput.Append(($html -replace "`r`n", "`n"))
}

# Cache-Version des Offline-Speichers: ändert sich genau dann, wenn sich eine ausgelieferte Datei ändert
Write-Output 'Offline-Speicher:'
foreach ($extra in @('index.html', 'manifest.webmanifest')) { [void]$script:hashInput.Append((Read-Text (Join-Path $root $extra))) }
$sha = [Security.Cryptography.SHA256]::Create()
$tag = (($sha.ComputeHash($enc.GetBytes($script:hashInput.ToString())) | ForEach-Object { $_.ToString('x2') }) -join '').Substring(0, 8)
$sw = Read-Text (Join-Path $root 'sw.js')
if ($sw -notmatch "const CACHE = '[^']*';") { throw "sw.js: Zeile 'const CACHE = ...' nicht gefunden." }
Save-Out (Join-Path $root 'sw.js') ([regex]::Replace($sw, "const CACHE = '[^']*';", "const CACHE = 'lernpfad7-$tag';"))

if ($Check) {
  if ($script:veraltet.Count) { Write-Output ''; Write-Output ("{0} Datei(en) veraltet. Bitte build.ps1 ausführen." -f $script:veraltet.Count); exit 1 }
  Write-Output ''; Write-Output 'Alle abgeleiteten Dateien sind aktuell.'
}

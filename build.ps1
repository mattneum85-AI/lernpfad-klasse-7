# Baut für jedes Fach aus index.html, CSS und JS eine einzige Datei (z. B. mathe/Mathe-Lernpfad.html).
# Diese Dateien laufen offline per Doppelklick im Browser, ohne Anmeldung. Start für alle Fächer: index.html
# Aufruf:  powershell -ExecutionPolicy Bypass -File build.ps1
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$enc = New-Object System.Text.UTF8Encoding($false)
$faecher = @(@{ dir = 'mathe'; out = 'Mathe-Lernpfad.html' }, @{ dir = 'physik'; out = 'Physik-Lernpfad.html' }, @{ dir = 'chemie'; out = 'Chemie-Lernpfad.html' }, @{ dir = 'biologie'; out = 'Biologie-Lernpfad.html' }, @{ dir = 'englisch'; out = 'Englisch-Lernpfad.html' })
foreach ($f in $faecher) {
  $dir = Join-Path $root $f.dir
  if (-not (Test-Path (Join-Path $dir 'index.html'))) { continue }
  $html = [IO.File]::ReadAllText((Join-Path $dir 'index.html'), $enc)
  $html = [regex]::Replace($html, '<link rel="stylesheet" href="([^"]+\.css)">', {
    param($m) $css = [IO.File]::ReadAllText((Join-Path $dir $m.Groups[1].Value), $enc); "<style>`n$css`n</style>" })
  $html = [regex]::Replace($html, '<script src="([^"]+\.js)"></script>', {
    param($m) $p = Join-Path $dir $m.Groups[1].Value; $js = [IO.File]::ReadAllText($p, $enc)
    if ($js -match '</script') { throw "$p enthält '</script' und kann nicht eingebettet werden." }
    "<script>`n$js`n</script>" })
  # Tablet-/App-Verweise gelten nur für die gehostete Version
  $html = $html -replace '<link rel="manifest"[^>]*>\r?\n', '' -replace '<link rel="apple-touch-icon"[^>]*>\r?\n', ''
  if ($html -match '<script src=|<link rel="stylesheet"') { throw "$($f.dir): Nicht alle Dateien wurden eingebettet." }
  $out = Join-Path $dir $f.out
  [IO.File]::WriteAllText($out, $html, $enc)
  Write-Output ("Fertig: {0} ({1:N0} KB)" -f $out, ((Get-Item $out).Length / 1KB))
}

# Instalador rápido: crea un acceso directo en el Escritorio que abre la página como app (Edge/Chrome).
# EDITA la línea de abajo con tu dirección real (Netlify o GitHub Pages):
$url = "https://TU-SITIO.netlify.app"
$edge = "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe"
$chrome = "$env:ProgramFiles\Google\Chrome\Application\chrome.exe"
$exe = if (Test-Path $edge) { $edge } elseif (Test-Path $chrome) { $chrome } else { $null }
if (-not $exe) { Write-Host "No se encontró Edge ni Chrome."; exit 1 }
$sh = New-Object -ComObject WScript.Shell
$lnk = $sh.CreateShortcut("$([Environment]::GetFolderPath('Desktop'))\Vincent Prime DJ.lnk")
$lnk.TargetPath = $exe; $lnk.Arguments = "--app=$url --autoplay-policy=no-user-gesture-required"; $lnk.Save()
Write-Host "Listo: acceso directo 'Vincent Prime DJ' creado en el Escritorio."

$ErrorActionPreference = 'Stop'

$iconsDir = "c:\instructify\cpd-academy\installer\icons"
$resDir = "c:\instructify\cpd-academy\android\app\src\main\res"

if (-not (Test-Path $resDir)) {
    throw "Android project not found at $resDir. Run 'npx cap add android' first."
}

$map = @{
    "mipmap-mdpi"    = "icon-48.png"
    "mipmap-hdpi"    = "icon-72.png"
    "mipmap-xhdpi"   = "icon-96.png"
    "mipmap-xxhdpi"  = "icon-144.png"
    "mipmap-xxxhdpi" = "icon-192.png"
}

foreach ($entry in $map.GetEnumerator()) {
    $destFolder = Join-Path $resDir $entry.Key
    New-Item -ItemType Directory -Force -Path $destFolder | Out-Null
    $src = Join-Path $iconsDir $entry.Value
    Copy-Item $src (Join-Path $destFolder "ic_launcher.png") -Force
    Copy-Item $src (Join-Path $destFolder "ic_launcher_round.png") -Force
    Copy-Item $src (Join-Path $destFolder "ic_launcher_foreground.png") -Force
}

Write-Output "Applied Instructify CPD Academy launcher icons to all Android mipmap densities."

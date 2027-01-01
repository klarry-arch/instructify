$ErrorActionPreference = 'Stop'

$root = "c:\instructify\cpd-academy"
$installerDir = Join-Path $root "installer"
$releaseDir = Join-Path $root "release"
$stageDir = Join-Path $installerDir "stage"
$icoPath = Join-Path $installerDir "icons\instructify-cpd.ico"
$csc = "C:\Windows\Microsoft.NET\Framework64\v4.0.30319\csc.exe"

if (-not (Test-Path $csc)) {
    throw "C# compiler not found at $csc"
}

if (-not (Test-Path (Join-Path $root "dist\index.html"))) {
    throw "dist/index.html not found. Run 'npm run build' first."
}

New-Item -ItemType Directory -Force -Path $releaseDir | Out-Null
if (Test-Path $stageDir) { Remove-Item $stageDir -Recurse -Force }
New-Item -ItemType Directory -Force -Path (Join-Path $stageDir "app") | Out-Null

# 1. Compile the Desktop App Launcher with Instructify icon
$launcherExe = Join-Path $stageDir "Instructify-CPD-Academy.exe"
& $csc /nologo /target:winexe /optimize+ `
    /win32icon:$icoPath `
    /out:$launcherExe `
    /r:System.dll /r:System.Drawing.dll /r:System.Windows.Forms.dll `
    (Join-Path $installerDir "InstructifyLauncher.cs")
if ($LASTEXITCODE -ne 0) { throw "Failed to compile InstructifyLauncher.cs" }

# 2. Stage app files & icon
Copy-Item (Join-Path $root "dist\*") (Join-Path $stageDir "app") -Recurse -Force
Copy-Item $icoPath (Join-Path $stageDir "instructify-cpd.ico") -Force

# 3. Create embedded payload.zip
$payloadZip = Join-Path $installerDir "payload.zip"
if (Test-Path $payloadZip) { Remove-Item $payloadZip -Force }
Add-Type -AssemblyName System.IO.Compression.FileSystem
[System.IO.Compression.ZipFile]::CreateFromDirectory($stageDir, $payloadZip, [System.IO.Compression.CompressionLevel]::Optimal, $false)

# 4. Compile the Self-Contained Setup Wizard EXE with Instructify icon & embedded payload
$setupExe = Join-Path $releaseDir "Instructify-CPD-Academy-Setup.exe"
& $csc /nologo /target:winexe /optimize+ `
    /win32icon:$icoPath `
    /resource:"$payloadZip,payload.zip" `
    /out:$setupExe `
    /r:System.dll /r:System.Drawing.dll /r:System.Windows.Forms.dll `
    /r:System.IO.Compression.dll /r:System.IO.Compression.FileSystem.dll `
    /r:Microsoft.CSharp.dll `
    (Join-Path $installerDir "InstructifySetup.cs")
if ($LASTEXITCODE -ne 0) { throw "Failed to compile InstructifySetup.cs" }

# Clean up temporary staging files
Remove-Item $stageDir -Recurse -Force
Remove-Item $payloadZip -Force

$sizeMb = [Math]::Round((Get-Item $setupExe).Length / 1MB, 2)
Write-Output "SUCCESS: Built $setupExe ($sizeMb MB) with embedded Instructify icon and offline app bundle."

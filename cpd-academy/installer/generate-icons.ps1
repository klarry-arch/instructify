$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing

$outDir = "c:\instructify\cpd-academy\installer\icons"
New-Item -ItemType Directory -Force -Path $outDir | Out-Null

function New-InstructifyBitmap([int]$size) {
    $bmp = New-Object System.Drawing.Bitmap($size, $size, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    $g.Clear([System.Drawing.Color]::Transparent)

    $s = $size / 128.0

    # Rounded square Deep Navy background (#0D306F)
    $radius = [float](28 * $s)
    $path = New-Object System.Drawing.Drawing2D.GraphicsPath
    $d = $radius * 2
    $path.AddArc(0, 0, $d, $d, 180, 90)
    $path.AddArc($size - $d, 0, $d, $d, 270, 90)
    $path.AddArc($size - $d, $size - $d, $d, $d, 0, 90)
    $path.AddArc(0, $size - $d, $d, $d, 90, 90)
    $path.CloseFigure()

    $navyBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 13, 48, 111))
    $g.FillPath($navyBrush, $path)

    # Subtle gold inner ring (#FFC928)
    $inset = [float](8 * $s)
    $r2 = [float](22 * $s)
    $d2 = $r2 * 2
    $innerPath = New-Object System.Drawing.Drawing2D.GraphicsPath
    $innerPath.AddArc($inset, $inset, $d2, $d2, 180, 90)
    $innerPath.AddArc($size - $inset - $d2, $inset, $d2, $d2, 270, 90)
    $innerPath.AddArc($size - $inset - $d2, $size - $inset - $d2, $d2, $d2, 0, 90)
    $innerPath.AddArc($inset, $size - $inset - $d2, $d2, $d2, 90, 90)
    $innerPath.CloseFigure()
    $goldPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(145, 255, 201, 40), [Math]::Max(1.0, [float](3 * $s)))
    $g.DrawPath($goldPen, $innerPath)

    # Gold dot for 'i' (#FFC928)
    $goldBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 255, 201, 40))
    $g.FillEllipse($goldBrush, [float](29 * $s), [float](27 * $s), [float](18 * $s), [float](18 * $s))

    # White stem for 'i'
    $whiteBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::White)
    $stemPath = New-Object System.Drawing.Drawing2D.GraphicsPath
    $sr = [float](8 * $s)
    $sd = $sr * 2
    $sx = [float](30 * $s); $sy = [float](52 * $s); $sw = [float](16 * $s); $sh = [float](44 * $s)
    $stemPath.AddArc($sx, $sy, $sd, $sd, 180, 90)
    $stemPath.AddArc($sx + $sw - $sd, $sy, $sd, $sd, 270, 90)
    $stemPath.AddArc($sx + $sw - $sd, $sy + $sh - $sd, $sd, $sd, 0, 90)
    $stemPath.AddArc($sx, $sy + $sh - $sd, $sd, $sd, 90, 90)
    $stemPath.CloseFigure()
    $g.FillPath($whiteBrush, $stemPath)

    # Education Green lower/full K (#22A06B)
    $greenBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 34, 160, 107))
    $kFull = @(
        (New-Object System.Drawing.PointF([float](58 * $s), [float](32 * $s))),
        (New-Object System.Drawing.PointF([float](74 * $s), [float](32 * $s))),
        (New-Object System.Drawing.PointF([float](74 * $s), [float](60 * $s))),
        (New-Object System.Drawing.PointF([float](96 * $s), [float](36 * $s))),
        (New-Object System.Drawing.PointF([float](114 * $s), [float](36 * $s))),
        (New-Object System.Drawing.PointF([float](88 * $s), [float](64 * $s))),
        (New-Object System.Drawing.PointF([float](115 * $s), [float](96 * $s))),
        (New-Object System.Drawing.PointF([float](96 * $s), [float](96 * $s))),
        (New-Object System.Drawing.PointF([float](74 * $s), [float](70 * $s))),
        (New-Object System.Drawing.PointF([float](74 * $s), [float](96 * $s))),
        (New-Object System.Drawing.PointF([float](58 * $s), [float](96 * $s)))
    )
    $g.FillPolygon($greenBrush, $kFull)

    # White upper K overlay
    $kUpper = @(
        (New-Object System.Drawing.PointF([float](58 * $s), [float](32 * $s))),
        (New-Object System.Drawing.PointF([float](74 * $s), [float](32 * $s))),
        (New-Object System.Drawing.PointF([float](74 * $s), [float](60 * $s))),
        (New-Object System.Drawing.PointF([float](96 * $s), [float](36 * $s))),
        (New-Object System.Drawing.PointF([float](114 * $s), [float](36 * $s))),
        (New-Object System.Drawing.PointF([float](88 * $s), [float](64 * $s))),
        (New-Object System.Drawing.PointF([float](74 * $s), [float](52 * $s))),
        (New-Object System.Drawing.PointF([float](58 * $s), [float](52 * $s)))
    )
    $g.FillPolygon($whiteBrush, $kUpper)

    $g.Dispose()
    return $bmp
}

# Export PNG sizes (including PWA & Android launcher sizes)
$pngSizes = @(16, 32, 48, 64, 72, 96, 128, 144, 192, 256, 512)
$icoPngBytes = @{}
foreach ($sz in $pngSizes) {
    $b = New-InstructifyBitmap $sz
    $path = Join-Path $outDir "icon-$sz.png"
    $b.Save($path, [System.Drawing.Imaging.ImageFormat]::Png)
    if ($sz -in @(16, 32, 48, 64, 256)) {
        $ms = New-Object System.IO.MemoryStream
        $b.Save($ms, [System.Drawing.Imaging.ImageFormat]::Png)
        $icoPngBytes[$sz] = $ms.ToArray()
        $ms.Dispose()
    }
    $b.Dispose()
}

# Copy 192 and 512 to public/icons for PWA manifest
Copy-Item (Join-Path $outDir "icon-192.png") "c:\instructify\cpd-academy\public\icons\icon-192.png" -Force
Copy-Item (Join-Path $outDir "icon-512.png") "c:\instructify\cpd-academy\public\icons\icon-512.png" -Force

# Build multi-resolution Windows .ico (16, 32, 48, 64, 256) with PNG frames (Vista/Win10/Win11 standard)
$icoPath = Join-Path $outDir "instructify-cpd.ico"
$icoSizes = @(16, 32, 48, 64, 256)
$fs = [System.IO.File]::Open($icoPath, [System.IO.FileMode]::Create)
$bw = New-Object System.IO.BinaryWriter($fs)
# ICONDIR header
$bw.Write([UInt16]0) # Reserved
$bw.Write([UInt16]1) # Type = ICO
$bw.Write([UInt16]$icoSizes.Count)

$offset = 6 + (16 * $icoSizes.Count)
foreach ($sz in $icoSizes) {
    $bytes = $icoPngBytes[$sz]
    $dim = if ($sz -ge 256) { [byte]0 } else { [byte]$sz }
    $bw.Write($dim)         # Width
    $bw.Write($dim)         # Height
    $bw.Write([byte]0)      # ColorCount
    $bw.Write([byte]0)      # Reserved
    $bw.Write([UInt16]1)    # Planes
    $bw.Write([UInt16]32)   # BitCount
    $bw.Write([UInt32]$bytes.Length)
    $bw.Write([UInt32]$offset)
    $offset += $bytes.Length
}
foreach ($sz in $icoSizes) {
    $bw.Write($icoPngBytes[$sz])
}
$bw.Flush()
$bw.Dispose()
$fs.Dispose()

Write-Output "Generated $icoPath ($( (Get-Item $icoPath).Length ) bytes) and all PNG sizes."

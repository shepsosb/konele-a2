Add-Type -AssemblyName System.Drawing

$outDir = Join-Path $PSScriptRoot "..\icons"
New-Item -ItemType Directory -Force -Path $outDir | Out-Null

function New-AppIcon {
  param(
    [int]$Size,
    [string]$FileName
  )

  $bmp = New-Object System.Drawing.Bitmap $Size, $Size
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
  $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit

  $s = $Size / 512.0

  # Estonian sky blue gradient background
  $rect = New-Object System.Drawing.Rectangle 0, 0, $Size, $Size
  $bgBrush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
    $rect,
    [System.Drawing.Color]::FromArgb(255, 0, 136, 238),
    [System.Drawing.Color]::FromArgb(255, 0, 82, 158),
    45
  )
  $g.FillRectangle($bgBrush, $rect)

  # Subtle Estonian tricolor bottom stripes
  $blackStripe = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(72, 15, 23, 42))
  $g.FillRectangle($blackStripe, [float]0, [float](396 * $s), [float]$Size, [float](38 * $s))
  $whiteStripe = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(40, 255, 255, 255))
  $g.FillRectangle($whiteStripe, [float]0, [float](434 * $s), [float]$Size, [float](78 * $s))

  $darkBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 17, 24, 39))
  $slateBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 30, 41, 59))
  $whiteBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::White)
  $redBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 239, 68, 68))
  $amberBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 251, 191, 36))
  $greenBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 88, 204, 2))
  $greenDarkBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 70, 163, 2))

  # Forked swallow tail
  $tailPts = @(
    (New-Object System.Drawing.PointF([float](176 * $s), [float](284 * $s))),
    (New-Object System.Drawing.PointF([float](88 * $s),  [float](368 * $s))),
    (New-Object System.Drawing.PointF([float](162 * $s), [float](324 * $s))),
    (New-Object System.Drawing.PointF([float](132 * $s), [float](394 * $s))),
    (New-Object System.Drawing.PointF([float](224 * $s), [float](322 * $s)))
  )
  $g.FillPolygon($darkBrush, $tailPts)

  # Left & right wings
  $rightWing = @(
    (New-Object System.Drawing.PointF([float](334 * $s), [float](232 * $s))),
    (New-Object System.Drawing.PointF([float](428 * $s), [float](188 * $s))),
    (New-Object System.Drawing.PointF([float](410 * $s), [float](272 * $s))),
    (New-Object System.Drawing.PointF([float](336 * $s), [float](292 * $s)))
  )
  $g.FillPolygon($darkBrush, $rightWing)

  $leftWing = @(
    (New-Object System.Drawing.PointF([float](174 * $s), [float](242 * $s))),
    (New-Object System.Drawing.PointF([float](110 * $s), [float](228 * $s))),
    (New-Object System.Drawing.PointF([float](128 * $s), [float](290 * $s))),
    (New-Object System.Drawing.PointF([float](188 * $s), [float](292 * $s)))
  )
  $g.FillPolygon($slateBrush, $leftWing)

  # Body
  $g.FillEllipse($slateBrush, [float](144 * $s), [float](168 * $s), [float](224 * $s), [float](192 * $s))

  # White belly
  $g.FillEllipse($whiteBrush, [float](192 * $s), [float](238 * $s), [float](152 * $s), [float](116 * $s))

  # Signature barn swallow crimson throat
  $g.FillEllipse($redBrush, [float](216 * $s), [float](204 * $s), [float](108 * $s), [float](56 * $s))

  # Head
  $g.FillEllipse($darkBrush, [float](202 * $s), [float](114 * $s), [float](140 * $s), [float](136 * $s))

  # Crimson forehead accent
  $g.FillEllipse($redBrush, [float](240 * $s), [float](132 * $s), [float](64 * $s), [float](24 * $s))

  # Eyes
  $g.FillEllipse($whiteBrush, [float](228 * $s), [float](164 * $s), [float](34 * $s), [float](34 * $s))
  $g.FillEllipse($whiteBrush, [float](282 * $s), [float](164 * $s), [float](34 * $s), [float](34 * $s))
  $g.FillEllipse($darkBrush,  [float](240 * $s), [float](173 * $s), [float](16 * $s), [float](16 * $s))
  $g.FillEllipse($darkBrush,  [float](294 * $s), [float](173 * $s), [float](16 * $s), [float](16 * $s))
  $g.FillEllipse($whiteBrush, [float](248 * $s), [float](175 * $s), [float](6 * $s),  [float](6 * $s))
  $g.FillEllipse($whiteBrush, [float](302 * $s), [float](175 * $s), [float](6 * $s),  [float](6 * $s))

  # Beak
  $beak = @(
    (New-Object System.Drawing.PointF([float](272 * $s), [float](196 * $s))),
    (New-Object System.Drawing.PointF([float](254 * $s), [float](216 * $s))),
    (New-Object System.Drawing.PointF([float](290 * $s), [float](216 * $s)))
  )
  $g.FillPolygon($amberBrush, $beak)

  # Green A2 pill badge (tactile 3D)
  $pillPathShadow = New-Object System.Drawing.Drawing2D.GraphicsPath
  $r = [float](36 * $s)
  $px = [float](308 * $s)
  $py = [float](354 * $s)
  $pw = [float](148 * $s)
  $ph = [float](76 * $s)
  $pillPathShadow.AddArc($px, $py, $ph, $ph, 90, 180)
  $pillPathShadow.AddArc($px + $pw - $ph, $py, $ph, $ph, 270, 180)
  $pillPathShadow.CloseFigure()
  $g.FillPath($greenDarkBrush, $pillPathShadow)

  $pillPath = New-Object System.Drawing.Drawing2D.GraphicsPath
  $pyTop = [float](346 * $s)
  $pillPath.AddArc($px, $pyTop, $ph, $ph, 90, 180)
  $pillPath.AddArc($px + $pw - $ph, $pyTop, $ph, $ph, 270, 180)
  $pillPath.CloseFigure()
  $g.FillPath($greenBrush, $pillPath)

  $font = New-Object System.Drawing.Font("Segoe UI", ([float](44 * $s)), [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
  $sf = New-Object System.Drawing.StringFormat
  $sf.Alignment = [System.Drawing.StringAlignment]::Center
  $sf.LineAlignment = [System.Drawing.StringAlignment]::Center
  $badgeRect = New-Object System.Drawing.RectangleF($px, $pyTop, $pw, $ph)
  $g.DrawString("A2", $font, $whiteBrush, $badgeRect, $sf)

  $outPath = Join-Path $outDir $FileName
  $bmp.Save($outPath, [System.Drawing.Imaging.ImageFormat]::Png)

  foreach ($obj in @($sf, $font, $pillPath, $pillPathShadow, $greenDarkBrush, $greenBrush, $amberBrush, $redBrush, $whiteBrush, $slateBrush, $darkBrush, $whiteStripe, $blackStripe, $bgBrush, $g, $bmp)) {
    $obj.Dispose()
  }
}

New-AppIcon -Size 180 -FileName "apple-touch-icon.png"
New-AppIcon -Size 192 -FileName "icon-192.png"
New-AppIcon -Size 512 -FileName "icon-512.png"
Write-Output "Generated PNG app icons in $outDir"

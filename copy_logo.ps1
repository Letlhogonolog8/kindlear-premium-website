$bytes = [System.IO.File]::ReadAllBytes('c:\Users\mudau\AppData\Local\Temp\zencoder\pasted\files\image-20260505191524-7gc3w7..png')
[System.IO.File]::WriteAllBytes('c:\Users\mudau\Desktop\kindleah-premium-website\assets\logo.png', $bytes)
Write-Host "Done. Size: $($bytes.Length) bytes"

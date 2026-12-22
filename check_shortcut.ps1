$sh = New-Object -ComObject WScript.Shell
$sc = $sh.CreateShortcut('C:\Users\AHMED220\Desktop\generatepromptai-pro.lnk')
Write-Host $sc.TargetPath
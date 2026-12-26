# Project Agent Rules — GeneratePromptAI_PRO

- Primary stack: Vite/TypeScript frontend + Rust/Tauri shell (MSVC link.exe), RTL Arabic support.
- Active skills paths: C:\Users\AHMED220\.agents\skills and C:\Users\AHMED220\.claude\skills.
- Default skill pipeline:
  1. ai-data-engineering & ai-safety-policy (check backups/quarantine, no secret leaks, 127.0.0.1 exclusions).
  2. ai-agent-delegation & ai-domain-judgment (scoped edits, preserve RTL & Tauri IPC contracts).
  3. ai-output-verification (verify npm run build, npm run tauri -- build, and bundle artifacts).
- Always report exact file paths, sizes, and exit codes. Never touch D:\TempSkills\t3-backup-* or t3-sqlite-quarantine-*.
## 5. أوامر PowerShell للتحقق والتغليف المحلي
- فحص الحالة والملفات البيئية: `git status -sb; Get-ChildItem -Recurse -Include *.env,.env.* -ErrorAction SilentlyContinue | Select-Object -ExpandProperty FullName`
- بناء واختبار بسجل: `$log = "D:\Logs\AgentsBuild\build_$(Get-Date -Format yyyyMMdd_HHmmss).log"; npm run build; npm run tauri -- build * Tee-Object -FilePath $log`
- تغليف محلي وحساب SHA-256: `$dist = Join-Path (Get-Location) "dist_pkg"; New-Item -ItemType Directory -Force -Path $dist | Out-Null; Get-FileHash -Algorithm SHA256 (Get-ChildItem $dist -File -Recurse).FullName | Export-Csv (Join-Path $dist "checksums.csv") -NoTypeInformation`
## Environment & Verification Guardrails (Windows / PowerShell 7.7.1)
- **Git System32 Guard & Alternative Profile:** Because `C:\Users\AHMED220\Documents\PowerShell` is unavailable on this machine, load `C:\Users\AHMED220\.config\powershell\profile.ps1` in PowerShell sessions (`pwsh -NoExit -File "C:\Users\AHMED220\.config\powershell\profile.ps1"` or `. "C:\Users\AHMED220\.config\powershell\profile.ps1"`). It blocks `git` commands inside `C:\Windows\System32` and sets `CARGO_TARGET_DIR`.
- **Secondary Cargo Cache:** Always run Rust/Tauri checks and builds with `CARGO_TARGET_DIR=D:\CargoCache\GeneratePromptAI_PRO` to avoid repeated ICU/dependency recompilation delays.
- **Line Endings:** Keep `.gitattributes` enforced so `git status --short` stays clean across Windows and macOS.
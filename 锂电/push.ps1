# 在 D:\DS\锂电 目录下双击运行 / 右键「使用 PowerShell 运行」
# 前提：已安装 Git（https://git-scm.com/download/win）
$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

if (-not (Test-Path ".git")) { git init -b main }

git add -A
git -c user.name="LaoT1021" -c user.email="LaoT1021@users.noreply.github.com" commit -m "站点原型：锂电笔记（博客形态，对标 dogfight360）"

git remote remove origin 2>$null
git remote add origin https://github.com/LaoT1021/BK.git
git push -u origin main

Write-Host ""
Write-Host "完成：https://github.com/LaoT1021/BK" -ForegroundColor Green
Write-Host "如需开启 GitHub Pages：Settings → Pages → Source 选 main / (root)" -ForegroundColor Yellow

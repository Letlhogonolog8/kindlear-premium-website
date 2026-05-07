@echo off
cd /d "C:\Users\mudau\Desktop\kindleah-premium-website"
git config user.email "kindleahinvestment@gmail.com"
git config user.name "Letlhogonolog8"
git add .
git commit -m "Initial commit: Kindleah InvePro premium website"
git branch -M main
git remote remove origin 2>nul
git remote add origin https://github.com/Letlhogonolog8/kindlear-premium-website.git
git push -u origin main

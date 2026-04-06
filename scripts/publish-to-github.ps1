# Creates github.com/$Owner/$Repo (if missing), sets origin, pushes main.
# Requires environment variable GITHUB_TOKEN:
#   Classic PAT: scope "repo". Create at: Settings → Developer settings → Personal access tokens.
#   Fine-grained PAT: Contents read/write on the target repo.
#
# Usage (run from repo root or anywhere):
#   $env:GITHUB_TOKEN = "your_token_here"
#   .\scripts\publish-to-github.ps1
#
# Optional: -Owner "yourname" -RepoName "education-project" -Private

param(
    [string] $Owner = "avarunreddy3699-ops",
    [string] $RepoName = "education-project",
    [switch] $Private
)

$ErrorActionPreference = "Stop"
$token = $env:GITHUB_TOKEN
if (-not $token) {
    Write-Host @'
Set a token first, then run this script again:

  $env:GITHUB_TOKEN = "paste_your_token_here"
  .\scripts\publish-to-github.ps1

Create a token: GitHub.com → Settings → Developer settings → Personal access tokens.
(Or use GitHub Desktop → Publish repository — no script or token needed.)
'@
    exit 1
}

$projectRoot = Split-Path $PSScriptRoot -Parent
Set-Location $projectRoot
Write-Host "Working in: $projectRoot"

if ($token.StartsWith("github_pat_")) {
    $apiAuth = "Bearer $token"
} else {
    $apiAuth = "token $token"
}

$headers = @{
    Authorization = $apiAuth
    Accept        = "application/vnd.github+json"
    "User-Agent"  = "education-project-publish"
}

$exists = $false
try {
    $null = Invoke-RestMethod -Uri "https://api.github.com/repos/$Owner/$RepoName" -Headers $headers -Method Get
    $exists = $true
} catch {
    if ($_.Exception.Response.StatusCode -ne [System.Net.HttpStatusCode]::NotFound) {
        throw
    }
}

if (-not $exists) {
    $body = @{
        name        = $RepoName
        description = "Education portal — FastAPI + React + Docker"
        private     = [bool]$Private
        auto_init   = $false
    } | ConvertTo-Json

    Write-Host "Creating $Owner/$RepoName on GitHub..."
    Invoke-RestMethod -Uri "https://api.github.com/user/repos" -Headers $headers -Method Post -Body $body -ContentType "application/json"
} else {
    Write-Host "Repository $Owner/$RepoName already exists — pushing only."
}

$remoteUrl = "https://github.com/$Owner/$RepoName.git"
git remote remove origin 2>$null
git remote add origin $remoteUrl
Write-Host "origin -> $remoteUrl"

# HTTPS push: PAT as password (GitHub accepts username + PAT)
$b64 = [Convert]::ToBase64String([Text.Encoding]::ASCII.GetBytes("${Owner}:${token}"))
Write-Host "Pushing branch main..."
git -c "http.extraHeader=Authorization: Basic $b64" push -u origin main

Write-Host ""
Write-Host "Done: https://github.com/$Owner/$RepoName"

<#
.SYNOPSIS
  Publishes content files to master through a branch + pull request + merge.

.DESCRIPTION
  Takes new/changed files under src/content (or the paths you pass), creates a
  branch from origin/master in a temporary worktree, commits them, pushes, opens
  a PR and merges it. Your current checkout and branch are left untouched.
  After a successful merge, new (untracked) files are removed from the local
  checkout because they now live in master (run `git pull` on master to get them).

.EXAMPLE
  ./scripts/publish-content.ps1
  ./scripts/publish-content.ps1 -Title "Tech radar 2026-11-30"
  ./scripts/publish-content.ps1 -Paths src/content/articles/foo.en.md,src/content/articles/foo.pt.md
  ./scripts/publish-content.ps1 -DryRun
#>
param(
  [string[]]$Paths,
  [string]$Title,
  [string]$Prefix = 'feat(content)',
  [switch]$NoMerge,
  [switch]$KeepLocal,
  [switch]$DryRun
)

$ErrorActionPreference = 'Stop'

function Invoke-Git {
  & git @args
  if ($LASTEXITCODE -ne 0) { throw "git $($args -join ' ') failed (exit $LASTEXITCODE)" }
}

$repoRoot = (git rev-parse --show-toplevel).Trim()
Set-Location $repoRoot

# 1. Collect files
if (-not $Paths -or $Paths.Count -eq 0) {
  $Paths = git status --porcelain --untracked-files=all -- src/content |
    Where-Object { $_ -notmatch '^ ?D' } |
    ForEach-Object { $_.Substring(3).Trim('"') }
}
$Paths = @($Paths | Where-Object { $_ } | ForEach-Object { $_ -replace '\\', '/' })
if ($Paths.Count -eq 0) { Write-Host 'Nothing to publish under src/content.'; exit 0 }

$untracked = @(git ls-files --others --exclude-standard -- $Paths)

# 2. Title / branch name
if (-not $Title) {
  $names = $Paths | ForEach-Object { [IO.Path]::GetFileNameWithoutExtension($_) -replace '\.(en|pt|es)$', '' } | Select-Object -Unique
  $Title = ($names -join ', ')
}
$slug = ($Title.ToLower() -replace '[^a-z0-9]+', '-').Trim('-')
if ($slug.Length -gt 40) { $slug = $slug.Substring(0, 40).Trim('-') }
$branch = "content/$(Get-Date -Format 'yyyyMMdd-HHmmss')-$slug"

Write-Host "Branch : $branch"
Write-Host "Title  : ${Prefix}: $Title"
Write-Host 'Files  :'; $Paths | ForEach-Object { Write-Host "  $_" }
if ($DryRun) { Write-Host '(dry run - nothing done)'; exit 0 }

# 3. Worktree from origin/master
Invoke-Git fetch origin master --quiet
$wt = Join-Path ([IO.Path]::GetTempPath()) ("pubcontent-" + [guid]::NewGuid().ToString('N').Substring(0, 8))
Invoke-Git worktree add -q -b $branch $wt origin/master

try {
  foreach ($p in $Paths) {
    $dest = Join-Path $wt $p
    New-Item -ItemType Directory -Force -Path (Split-Path $dest) | Out-Null
    Copy-Item -LiteralPath (Join-Path $repoRoot $p) -Destination $dest -Force
  }

  Push-Location $wt
  try {
    Invoke-Git add -- $Paths
    git diff --cached --quiet
    if ($LASTEXITCODE -eq 0) { Write-Host 'Files are identical to master - nothing to publish.'; return }

    Invoke-Git commit -q -m "${Prefix}: $Title"
    Invoke-Git push -q -u origin $branch

    $body = "Content publish:`n`n" + (($Paths | ForEach-Object { "- ``$_``" }) -join "`n")
    $prUrl = (gh pr create --base master --head $branch --title "${Prefix}: $Title" --body $body).Trim()
    if ($LASTEXITCODE -ne 0) { throw 'gh pr create failed' }
    Write-Host "PR     : $prUrl"

    if (-not $NoMerge) {
      gh pr merge $prUrl --merge --delete-branch=false
      if ($LASTEXITCODE -ne 0) { throw 'gh pr merge failed' }
      git push -q origin --delete $branch 2>$null
      Write-Host 'Merged into master.'
    }
  } finally { Pop-Location }
}
finally {
  git worktree remove --force $wt 2>$null
  if (-not $NoMerge) { git branch -D $branch -q 2>$null }
}

# 4. Clean up local copies of new files (they are in master now)
if (-not $NoMerge -and -not $KeepLocal -and $untracked.Count -gt 0) {
  $untracked | ForEach-Object { Remove-Item -LiteralPath (Join-Path $repoRoot $_) -Force }
  Write-Host "Removed $($untracked.Count) local untracked copy(ies). Run 'git checkout master; git pull' to see them."
}

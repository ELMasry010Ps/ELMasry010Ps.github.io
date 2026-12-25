# deploy.ps1 - auto-push any change to the live site (GitHub Pages)
#
#   .\deploy.ps1                 one-shot: commit whatever changed, then push
#   .\deploy.ps1 -Message "..."  one-shot with a custom commit message
#   .\deploy.ps1 -Watch          keep running: any edit is committed + pushed
#                                automatically (Ctrl+C to stop)
#
# Push failures are retried on the next cycle, so no commit is left behind.

param(
    [switch]$Watch,
    [string]$Message = ""
)

$git = "D:\ElMaSrY010 AI Studio\Apps\Git\cmd\git.exe"
$repo = $PSScriptRoot
$env:GIT_TERMINAL_PROMPT = "0"

function Sync-Repo([string]$msg) {
    & $git -C $repo add -A
    $dirty = [bool](& $git -C $repo status --porcelain)
    if ($dirty) {
        if (-not $msg) { $msg = "chore(host): auto-deploy " + (Get-Date -Format "yyyy-MM-dd HH:mm:ss") }
        & $git -C $repo commit -q -m $msg
        if ($LASTEXITCODE -ne 0) { Write-Host "COMMIT FAILED"; return $false }
        Write-Host "committed: $msg"
    }
    # origin/main only advances on a successful push, so a gap = pending push
    if ([int](& $git -C $repo rev-list --count origin/main..HEAD) -gt 0) {
        & $git -C $repo push origin main
        if ($LASTEXITCODE -ne 0) { Write-Host "PUSH FAILED - will retry"; return $false }
        Write-Host "pushed to origin/main"
        return $true
    }
    if (-not $dirty) { Write-Host "nothing to do" }
    return $true
}

if (-not $Watch) {
    Sync-Repo $Message | Out-Null
    exit 0
}

Write-Host "Watching $repo - Ctrl+C to stop"
while ($true) {
    Start-Sleep -Seconds 3
    $dirty = [bool](& $git -C $repo status --porcelain)
    if (-not $dirty) {
        # a commit may have failed to push earlier - keep retrying it
        if ([int](& $git -C $repo rev-list --count origin/main..HEAD) -gt 0) { Sync-Repo "" | Out-Null }
        continue
    }
    Start-Sleep -Seconds 3   # debounce: wait for the edit burst to settle
    if ([bool](& $git -C $repo status --porcelain)) { Sync-Repo "" | Out-Null }
}

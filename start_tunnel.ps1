# start_tunnel.ps1 - Inicia el tunel Cloudflare hacia IIS en segundo plano
$root = $PSScriptRoot
if (-not $root) { $root = Get-Location }

$cloudflared = Join-Path $root "cloudflared.exe"
if (-not (Test-Path $cloudflared)) {
    $cloudflared = "C:\Users\sopor\.gemini\antigravity\brain\1a8d2806-066c-492b-a63d-9edfbfc81e11\scratch\cloudflared.exe"
}

$logFile = Join-Path $root "tunnel.log"
if (Test-Path $logFile) { Remove-Item $logFile -Force }

Get-Process -Name "cloudflared" -ErrorAction SilentlyContinue | Stop-Process -Force
Start-Sleep -Milliseconds 500

$proc = Start-Process -FilePath $cloudflared -ArgumentList "tunnel", "--url", "http://192.168.56.101:80", "--http-host-header", "localhost", "--protocol", "http2", "--no-autoupdate" -RedirectStandardError $logFile -PassThru -WindowStyle Hidden

Write-Host "Cloudflared PID: $($proc.Id)"

$tunnelUrl = $null
for ($i = 0; $i -lt 30; $i++) {
    Start-Sleep -Seconds 1
    if (Test-Path $logFile) {
        $content = Get-Content $logFile -Raw -ErrorAction SilentlyContinue
        if ($content -match '(https://[a-zA-Z0-9-]+\.trycloudflare\.com)') {
            $tunnelUrl = $matches[1]
            break
        }
    }
}

if ($tunnelUrl) {
    Write-Host "TUNNEL_URL=$tunnelUrl"
    $tunnelHost = $tunnelUrl.Replace('https://', '').TrimEnd('/')
    Write-Host "TUNNEL_HOST=$tunnelHost"
    Set-Content -Path (Join-Path $root "tunnel_url.txt") -Value $tunnelUrl
} else {
    Write-Error "No se pudo obtener la URL del tunel en 30 segundos. Revisa tunnel.log"
}

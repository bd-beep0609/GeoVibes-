# query_cloudns_zones.ps1 - Consulta zonas y gestiona registros en ClouDNS
param(
    [string]$Action = "list", # "list" o "add-cname"
    [string]$TunnelHost = "",
    [string]$RecordHost = "www"
)

$root = $PSScriptRoot
if (-not $root) { $root = Get-Location }
$envFile = Join-Path $root ".env.cloudns"

if (-not (Test-Path $envFile)) {
    Write-Error "No se encontro el archivo .env.cloudns"
    exit 1
}

$envVars = @{}
Get-Content $envFile | ForEach-Object {
    $line = $_.Trim()
    if ($line -and -not $line.StartsWith('#')) {
        $parts = $line.Split('=', 2)
        if ($parts.Count -eq 2) {
            $envVars[$parts[0].Trim()] = $parts[1].Trim()
        }
    }
}

$authId = $envVars['CLOUDNS_AUTH_ID']
$authPass = $envVars['CLOUDNS_AUTH_PASSWORD']
$zone = $envVars['CLOUDNS_ZONE']

if (-not $authId -or -not $authPass) {
    Write-Error "Credenciales de ClouDNS faltantes en .env.cloudns"
    exit 1
}

if ($Action -eq "list") {
    $uri = "https://api.cloudns.net/dns/list-zones.json?auth-id=$authId&auth-password=$authPass"
    try {
        $res = Invoke-RestMethod -Uri $uri -Method Get -TimeoutSec 10
        return $res
    } catch {
        Write-Host "ERROR_API: $($_.Exception.Message)"
    }
} elseif ($Action -eq "add-cname") {
    if (-not $TunnelHost) {
        Write-Error "Se requiere el parametro -TunnelHost"
        exit 1
    }
    if ($zone -eq "TU_ZONA_CLOUDNS" -or -not $zone) {
        Write-Error "CLOUDNS_ZONE aun tiene el valor por defecto 'TU_ZONA_CLOUDNS'. Por favor especifica tu zona real en .env.cloudns"
        exit 1
    }
    $body = @{
        "auth-id" = $authId
        "auth-password" = $authPass
        "domain-name" = $zone
        "record-type" = "CNAME"
        "host" = $RecordHost
        "record" = $TunnelHost
        "ttl" = 300
    }
    try {
        $res = Invoke-RestMethod -Uri "https://api.cloudns.net/dns/add-record.json" -Method Post -Body $body -TimeoutSec 10
        return $res
    } catch {
        Write-Host "ERROR_API: $($_.Exception.Message)"
    }
}

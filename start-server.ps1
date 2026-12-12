$port = 8080
$root = $PSScriptRoot
$mimeTypes = @{
    '.html' = 'text/html; charset=utf-8'
    '.css'  = 'text/css; charset=utf-8'
    '.js'   = 'application/javascript; charset=utf-8'
    '.json' = 'application/json; charset=utf-8'
    '.svg'  = 'image/svg+xml'
    '.png'  = 'image/png'
}

$listener = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Any, $port)
$listener.Start()

$localIp = (Get-NetIPAddress -AddressFamily IPv4 |
    Where-Object { $_.InterfaceAlias -notmatch 'Loopback' -and $_.IPAddress -notlike '169.254.*' } |
    Select-Object -First 1 -ExpandProperty IPAddress)

Write-Host "Server running:" -ForegroundColor Green
Write-Host "  On this PC:     http://localhost:$port/"
if ($localIp) {
    Write-Host "  On Redmi Pad SE: http://$localIp`:$port/" -ForegroundColor Cyan
}
Write-Host "Press Ctrl+C to stop."

try {
    while ($true) {
        $client = $listener.AcceptTcpClient()
        try {
            $stream = $client.GetStream()
            $reader = [System.IO.StreamReader]::new($stream, [System.Text.Encoding]::ASCII, $false, 1024, $true)
            $requestLine = $reader.ReadLine()
            while ($reader.ReadLine()) {}

            if ($requestLine -match '^(?:GET|HEAD)\s+([^\s?]+)') {
                $relPath = $Matches[1].TrimStart('/')
                if ([string]::IsNullOrEmpty($relPath)) { $relPath = 'index.html' }
                $relPath = $relPath.Replace('/', [System.IO.Path]::DirectorySeparatorChar)
                $fullPath = [System.IO.Path]::GetFullPath((Join-Path $root $relPath))

                if ($fullPath.StartsWith($root) -and (Test-Path $fullPath -PathType Leaf)) {
                    $ext = [System.IO.Path]::GetExtension($fullPath).ToLowerInvariant()
                    $ctype = if ($mimeTypes.ContainsKey($ext)) { $mimeTypes[$ext] } else { 'application/octet-stream' }
                    $bytes = [System.IO.File]::ReadAllBytes($fullPath)
                    $header = "HTTP/1.1 200 OK`r`nContent-Type: $ctype`r`nContent-Length: $($bytes.Length)`r`nConnection: close`r`n`r`n"
                    $hBytes = [System.Text.Encoding]::ASCII.GetBytes($header)
                    $stream.Write($hBytes, 0, $hBytes.Length)
                    if (-not $requestLine.StartsWith('HEAD')) {
                        $stream.Write($bytes, 0, $bytes.Length)
                    }
                } else {
                    $body = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found")
                    $header = "HTTP/1.1 404 Not Found`r`nContent-Type: text/plain`r`nContent-Length: $($body.Length)`r`nConnection: close`r`n`r`n"
                    $hBytes = [System.Text.Encoding]::ASCII.GetBytes($header)
                    $stream.Write($hBytes, 0, $hBytes.Length)
                    $stream.Write($body, 0, $body.Length)
                }
            }
        } finally {
            $client.Close()
        }
    }
} finally {
    $listener.Stop()
}

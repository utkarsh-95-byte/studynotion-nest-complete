param([ValidateSet('dev', 'test')][string]$Database = 'dev')
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$local = Join-Path $root '.studynotion-local'
$media = Join-Path $local 'media'
New-Item -ItemType Directory -Force $local, $media | Out-Null
$openssl = Get-Command openssl.exe -ErrorAction SilentlyContinue | Select-Object -ExpandProperty Source
if (!$openssl) { $openssl = 'C:/Program Files/Git/usr/bin/openssl.exe' }
if (!(Test-Path -LiteralPath $openssl)) { throw 'OpenSSL is required to generate a local TLS certificate' }
$tlsKey = Join-Path $local 'localhost.key'
$tlsCert = Join-Path $local 'localhost.pem'
if (!(Test-Path -LiteralPath $tlsKey) -and !(Test-Path -LiteralPath $tlsCert)) {
  $ErrorActionPreference = 'Continue'
  & $openssl req -x509 -nodes -newkey rsa:2048 -days 30 -keyout $tlsKey -out $tlsCert -subj /CN=localhost -addext subjectAltName=DNS:localhost -addext basicConstraints=critical,CA:FALSE 2>$null
  $exitCode = $LASTEXITCODE
  $ErrorActionPreference = 'Stop'
  if ($exitCode -ne 0) { throw 'Local certificate generation failed' }
}
if (!(Test-Path -LiteralPath $tlsKey) -or !(Test-Path -LiteralPath $tlsCert)) { throw 'Local certificate pair is incomplete' }

$identity = "studynotion_$Database"
$password = & wsl.exe -d Debian -- bash -lc "cat ~/.local/share/studynotion-session-a/$identity"
if ($LASTEXITCODE -ne 0 -or $password -cnotmatch '^[a-f0-9]{64}$') { throw 'Run the MongoDB start script before generating configuration' }
$target = Join-Path $local ".env.$Database"
if (!(Test-Path -LiteralPath $target)) {
  $signing = (& $openssl rand -hex 48).Trim()
  $fixture = (& $openssl rand -hex 24).Trim()
  $suffix = if ($Database -eq 'dev') { '5443' } else { '5444' }
  $paths = @{ SESSION_A_CLIENT_DIR = "$root/build"; SESSION_A_MEDIA_DIR = $media; SESSION_A_TLS_KEY = $tlsKey; SESSION_A_TLS_CERT = $tlsCert }
  $lines = @(
    'STUDYNOTION_PROFILE=session-a',
    "SESSION_A_ORIGIN=https://localhost:$suffix",
    "SESSION_A_MONGO_URI=mongodb://${identity}:${password}@127.0.0.1:27028/${identity}?directConnection=true&replicaSet=studynotion",
    "JWT_SECRET=$signing",
    "SESSION_A_FIXTURE_PASSWORD=$fixture",
    'RAZORPAY_ENABLED=false'
  )
  foreach ($key in $paths.Keys) {
    $path = $paths[$key].Replace('\', '/')
    $lines += "$key='$path'"
  }
  [IO.File]::WriteAllLines($target, $lines)
}
Write-Output "Local configuration ready for $Database in .studynotion-local"

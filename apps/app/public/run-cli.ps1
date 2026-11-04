# Run the DataTug CLI, installing or updating it first when needed (Windows PowerShell 5.1 and PowerShell 7).
#
#   & ([scriptblock]::Create((irm https://datatug.app/run-cli.ps1)))                                       # opens the TUI
#   & ([scriptblock]::Create((irm https://datatug.app/run-cli.ps1))) ui --deep-link 'https://datatug.app/project/...'
#
# `irm ... | iex` cannot pass arguments, so the script is run as a script block: everything after it is passed to
# `datatug` exactly as given, and $LASTEXITCODE is the CLI's exit code.
#
# The CLI is looked for on PATH, then in the installer's install directory (DATATUG_INSTALL_DIR, or
# %LOCALAPPDATA%\DataTug\bin). When it is missing, or older than $DATATUG_MIN_VERSION below, the official installer
# https://datatug.app/get-cli.ps1 is downloaded (https, TLS 1.2, no redirect) and run; it verifies the release's SHA-256
# checksum. DATATUG_INSTALL_DIR and DATATUG_VERSION mean the same as for get-cli.ps1. A freshly installed CLI is run by its
# full path, since this session's PATH is not updated.
#
# Everything lives inside one function that is called on the last line, so a download that is cut short never runs a
# partial script, and no preference, helper or variable reaches the caller's session.

function Invoke-DataTugCli {
    # The oldest CLI release this script accepts; an older one is updated to the latest release first.
    # A release tag vX.Y.Z (no pre-release); v0.0.0 would accept any installed CLI. v0.141.1 opens every
    # project kind with `datatug ui --deep-link <address>`, DataTug Cloud ones included.
    $DATATUG_MIN_VERSION = "v0.141.1"

    $ErrorActionPreference = "Stop"
    $ProgressPreference = "SilentlyContinue"
    $InstallerUrl = "https://datatug.app/get-cli.ps1"

    function Fail([string]$Message) {
        throw "datatug run: $Message"
    }

    # The X.Y.Z of the first semantic version in $Text (a leading v optional) and whether it is a pre-release; $null for
    # none (a dev build, an error).
    function Get-CoreVersion([string]$Text) {
        $Match = [Regex]::Match("$Text", '(\d+)\.(\d+)\.(\d+)(-[0-9A-Za-z.-]+)?')
        if (-not $Match.Success) { return $null }
        return [pscustomobject]@{
            Version    = [version]"$($Match.Groups[1].Value).$($Match.Groups[2].Value).$($Match.Groups[3].Value)"
            PreRelease = $Match.Groups[4].Success
        }
    }

    if ($DATATUG_MIN_VERSION -cnotmatch '^v(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)\z') {
        Fail "DATATUG_MIN_VERSION must be a release tag such as v0.32.0"
    }
    $Minimum = [version]$DATATUG_MIN_VERSION.Substring(1)

    $InstallDir = $env:DATATUG_INSTALL_DIR
    if (-not $InstallDir) {
        $InstallDir = Join-Path ([Environment]::GetFolderPath([Environment+SpecialFolder]::LocalApplicationData)) "DataTug\bin"
    }
    $Installed = Join-Path $InstallDir "datatug.exe"

    $Cli = Get-Command datatug -CommandType Application -ErrorAction SilentlyContinue | Select-Object -First 1 -ExpandProperty Source
    if (-not $Cli -and (Test-Path -LiteralPath $Installed -PathType Leaf)) {
        $Cli = $Installed
    }

    $Install = $false
    if (-not $Cli) {
        $Install = $true
        Write-Host "Installing DataTug CLI"
    } elseif ($Minimum -ne [version]"0.0.0") {
        $Reported = $null
        # an old CLI that writes to stderr or fails must not stop the script: it is then simply updated
        try { $Reported = (& { $ErrorActionPreference = "Continue"; & $Cli --version 2>$null } | Out-String) } catch { $Reported = $null }
        $Current = Get-CoreVersion $Reported
        if (-not $Current -or $Current.Version -lt $Minimum -or ($Current.Version -eq $Minimum -and $Current.PreRelease)) {
            $Install = $true
            $Shown = if ($Current) { "v$($Current.Version)" } else { "vunknown" }
            Write-Host "Updating DataTug CLI $Shown -> latest"
        }
    }

    if ($Install) {
        $SavedProtocol = [Net.ServicePointManager]::SecurityProtocol
        try {
            [Net.ServicePointManager]::SecurityProtocol = $SavedProtocol -bor [Net.SecurityProtocolType]::Tls12
            try {
                # no redirect is followed: the installer is served at this https address itself
                $Response = Invoke-WebRequest -UseBasicParsing -Uri $InstallerUrl -MaximumRedirection 0
            } catch {
                Fail "could not download ${InstallerUrl}: $($_.Exception.Message)"
            }
            if ($Response.StatusCode -ne 200) {
                Fail "could not download ${InstallerUrl}: status $($Response.StatusCode)"
            }
            $Source = [string]$Response.Content
            # only a complete installer is run: it starts with its header and ends with its call
            $Lines = @($Source -split "\r?\n" | Where-Object { $_.Trim() -ne "" })
            if ($Lines.Count -lt 2 -or -not $Lines[0].StartsWith("# Install an official DataTug CLI release") -or $Lines[-1].Trim() -ne "Install-DataTugCli") {
                Fail "$InstallerUrl is not the DataTug installer"
            }
        } finally {
            [Net.ServicePointManager]::SecurityProtocol = $SavedProtocol
        }
        & ([scriptblock]::Create($Source))
        # run what was just installed, by its full path: this session's PATH has not changed
        $Cli = $Installed
        if (-not (Test-Path -LiteralPath $Cli -PathType Leaf)) {
            Fail "the installer did not install $Cli"
        }
    }

    & $Cli @args
}

Invoke-DataTugCli @args

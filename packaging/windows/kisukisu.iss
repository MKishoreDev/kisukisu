; Kisukisu — Windows installer (Inno Setup 6)
;
;   iscc /DAppVersion=1.1.0 packaging\windows\kisukisu.iss
;
; * Installs for the current user only (no administrator / UAC prompt).
; * Start-menu entry, optional desktop icon, clean uninstall from Settings → Apps.
; * Your scripts in %USERPROFILE%\.kisukisu are never touched by install or uninstall.

#ifndef AppVersion
  #define AppVersion "0.0.0"
#endif

#define AppName "Kisukisu"
#define AppPublisher "Kishore M & Kisukisu contributors"
#define AppURL "https://github.com/MKishoreDev/kisukisu"
#define AppExe "Kisukisu.exe"

[Setup]
AppId={{6F3C2B9E-4E1A-4C8B-9B7D-2A6E5F1C8D40}
AppName={#AppName}
AppVersion={#AppVersion}
AppVerName={#AppName} {#AppVersion}
AppPublisher={#AppPublisher}
AppPublisherURL={#AppURL}
AppSupportURL={#AppURL}/issues
AppUpdatesURL={#AppURL}/releases
VersionInfoVersion={#AppVersion}
VersionInfoProductName={#AppName}
VersionInfoDescription={#AppName} installer
DefaultDirName={localappdata}\Programs\{#AppName}
DefaultGroupName={#AppName}
DisableProgramGroupPage=yes
PrivilegesRequired=lowest
PrivilegesRequiredOverridesAllowed=dialog
ArchitecturesAllowed=x64compatible
ArchitecturesInstallIn64BitMode=x64compatible
MinVersion=10.0
OutputDir=..\..\dist
OutputBaseFilename=Kisukisu-Windows-x64-Setup
SetupIconFile=..\..\kisukisu\assets\logo.ico
UninstallDisplayIcon={app}\{#AppExe}
UninstallDisplayName={#AppName}
LicenseFile=..\..\LICENSE
Compression=lzma2/max
SolidCompression=yes
WizardStyle=modern
CloseApplications=yes
RestartApplications=no

[Languages]
Name: "english"; MessagesFile: "compiler:Default.isl"

[Tasks]
Name: "desktopicon"; Description: "{cm:CreateDesktopIcon}"; GroupDescription: "{cm:AdditionalIcons}"; Flags: unchecked

[Files]
Source: "..\..\dist\Kisukisu\*"; DestDir: "{app}"; Flags: ignoreversion recursesubdirs createallsubdirs

[Icons]
Name: "{group}\{#AppName}"; Filename: "{app}\{#AppExe}"
Name: "{group}\Uninstall {#AppName}"; Filename: "{uninstallexe}"
Name: "{autodesktop}\{#AppName}"; Filename: "{app}\{#AppExe}"; Tasks: desktopicon

[Run]
Filename: "{app}\{#AppExe}"; Description: "{cm:LaunchProgram,{#AppName}}"; Flags: nowait postinstall skipifsilent

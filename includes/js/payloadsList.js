var payloadsPath = "./includes/payloads/Bins/";
var legacyPayloadsPath = "./includes/payloads/Legacy/";
var homebrewPath = "./includes/payloads/Homebrew/";
var linuxPath = "./includes/payloads/Linux/";
var modsPath = "./includes/payloads/Mods/";

var payloadsList = [
  {
    id: "FTP",
    name: "FTP",
    author: "Scene Collective",
    description: "Enables FTP server access for file transfers.",
    specificFW: "4.73 - latest",
    category: "tools",
    src: payloadsPath + "ps4-ftp.bin",
    legacySrc: legacyPayloadsPath + "ps4-ftp-legacy.bin"
    
  },
  {
    id: "ExploitBinLoader",
    name: "Exploit Bin Loader",
    author: "Exploit",
    description: "Launches BinLoader server on port 9020 to send bin payloads.",
    specificFW: "4.50 - 5.07, 7.00 - 9.60",
    category: "tools",
    src: undefined,
    legacySrc: undefined
  },
  {
    id: "ElfLoader",
    name: "Elf Loader",
    author: "John T&#246;rnblom and ItsJokerZz",
    description: "Launches the Elf Loader server on port 9021 to receive ELF payloads.",
    specificFW: "4.71 - latest",
    category: "tools",
    src: payloadsPath + "elfldr.elf"
  },
  {
    id: "DisableUpdates",
    name: "Disable Updates",
    author: "Scene Collective",
    description: "Disables automatic system software updates.",
    specificFW: "4.73 - latest",
    category: "tools",
    src: payloadsPath + "ps4-disable-updates.bin",
    legacySrc: legacyPayloadsPath + "ps4-disable-updates-legacy.bin"
  },
  {
    id: "EnableUpdates",
    name: "Enable Updates",
    author: "Scene Collective",
    description: "Enables automatic system software updates.",
    specificFW: "4.73 - latest",
    category: "tools",
    src: payloadsPath + "ps4-enable-updates.bin",
    requiresInternet: true
  },
  {
    id: "DBRebuilder",
    name: "Database Rebuilder",
    author: "4GAMER",
    description: "Rebuilds the PS4's FPKG database, bringing homebrew icons back to the home screen.",
    specificFW: "4.73 - latest",
    category: "tools",
    src: payloadsPath + "db-rebuilder-v0.2.bin",
    needsPayloadLoader: true
  },
  {
    id: "DetectSouthbridge",
    name: "Detect Southbridge",
    author: "ELMasry010",
    description: "Detects your PS4's Southbridge. Useful for setting up PS4 Linux.",
    specificFW: "4.73 - latest",
    category: "tools",
    src: payloadsPath + "ps4-southbridge-detector.bin"
  },
  {
    id: "EnableBrowser",
    name: "PS4 Enable Browser",
    author: "Scene Collective",
    description: "Permenently activates the browser without needing to sign into PSN.",
    specificFW: "4.50 - 5.07",
    category: "tools",
    legacySrc: legacyPayloadsPath + "ps4-enable-browser-legacy.bin"
  },
  {
    id: "FanThreshold",
    name: "Fan Threshold",
    author: "Scene Collective",
    description: "Sets the cooling fan's profile on the PlayStation 4",
    specificFW: "4.73 - latest",
    category: "tools",
    src: null
  },
  {
    id: "WebSrv",
    name: "PS4 Websrv",
    author: "ELMasry010",
    description: "Launches a web server on port 80 on the PS4 to load payloads using external devices on the fly.",
    specificFW: "4.73 - latest",
    category: "tools",
    src: payloadsPath + "ps4-websrv.bin",
    needsPayloadLoader: true,
  },
  {
    id: "NpFakeSignin",
    name: "NP Fake Signin",
    author: "earthonion",
    description: "Sets PSN state to 'signed in' on PS4, use after fake activation. Useful for vue after free",
    specificFW: "4.71 - 14.00",
    category: "tools",
    src: payloadsPath + "np-fake-signin-ps4.elf",
    needsPayloadLoader: true
  },
  {
    id: "BackupDB",
    name: "Backup DB",
    author: "Stooged",
    description: "Backs up your PS4's databases, licenses, and user data. Note this may not be useful if you have to reinitalize as your keys may change.",
    specificFW: "4.73 - latest",
    category: "tools",
    src: payloadsPath + "ps4-backup.bin"
  },
  {
    id: "RestoreDB",
    name: "Restore DB",
    author: "Stooged",
    description: "Restores the data saved in the 'Backup' payload.",
    specificFW: "4.73 - latest",
    category: "tools",
    src: payloadsPath + "ps4-restore.bin"
  },
  {
    id: "ExitIDU",
    name: "Exit IDU",
    author: "Scene Collective",
    description: "Exits IDU mode and restarts the console.",
    specificFW: "4.73 - latest",
    category: "tools",
    src: payloadsPath + "ps4-exit-idu.bin",
    requiresInternet: true,
    requiresInternet: true
  },
  {
    id: "WebRTE",
    name: "WebRTE",
    author: "Made by golden<br>updated by EchoStretch",
    description: "Web Realtime Trainer Engine",
    specificFW: "5.05, 6.72, 7.00 - 11.00",
    category: "tools",
    src: payloadsPath + "WebRTE.bin"
  },
  {
    id: "HistoryBlocker",
    name: "History Blocker",
    author: "Stooged",
    description: "Blocks the browser from remembering and returning to the last opened page on start. Run again to enable/disable.",
    specificFW: "4.73 - latest",
    category: "tools",
    src: payloadsPath + "ps4-history-blocker.bin"
  },
  {
    id: "App2USB",
    name: "App2USB",
    author: "Stooged",
    description: "Unofficially Moves installed applications to an external USB drive.",
    specificFW: "4.73 - latest",
    category: "tools",
    src: payloadsPath + "ps4-app2usb.bin"
  },
  {
    id: "Linux512mb",
    name: "Linux Loader 512MB (recommended)",
    author: "ps4boot<br>ELMasry010, rmux",
    description: "Linux Loader for all consoles. Recommended - it works stable on latest kernels with Dynamic VRAM (GTT) <br>Allocates 512MB VRAM.",
    specificFW: "5.05, 6.72 - 14.04",
    category: "linux",
    src: linuxPath + "linux-512mb.elf",
    needsPayloadLoader: true
  },
  {
    id: "Linux1024mb",
    name: "Linux Loader 1GB",
    author: "ps4boot<br>ELMasry010, rmux",
    description: "Linux Loader for all consoles. Allocates 1GB VRAM.",
    specificFW: "5.05, 6.72 - 14.04",
    category: "linux",
    src: linuxPath + "linux-1024mb.elf",
    needsPayloadLoader: true
  },
  {
    id: "Linux2048mb",
    name: "Linux Loader 2GB",
    author: "ps4boot<br>ELMasry010, rmux",
    description: "Linux Loader for all consoles. Allocates 2GB VRAM.",
    specificFW: "5.05, 6.72 - 14.04",
    category: "linux",
    src: linuxPath + "linux-2048mb.elf",
    needsPayloadLoader: true,
    requiresInternet: true
  },
  {
    id: "Linux2560mb",
    name: "Linux Loader 2.5GB",
    author: "ps4boot<br>ELMasry010, rmux",
    description: "Linux Loader for all consoles. Allocates 2.5GB VRAM.",
    specificFW: "5.05, 6.72 - 14.04",
    category: "linux",
    src: linuxPath + "linux-2560mb.elf",
    needsPayloadLoader: true,
    requiresInternet: true
  },
  {
    id: "Linux3072mb",
    name: "Linux Loader 3GB",
    author: "ps4boot<br>ELMasry010, rmux",
    description: "Linux Loader for all consoles. Allocates 3GB VRAM.",
    specificFW: "5.05, 6.72 - 14.04",
    category: "linux",
    src: linuxPath + "linux-3072mb.elf",
    needsPayloadLoader: true,
    requiresInternet: true
  },
  {
    id: "Linux4096mb",
    name: "Linux Loader 4GB",
    author: "ps4boot<br>ELMasry010, rmux",
    description: "Linux Loader for all consoles. Allocates 4GB VRAM.",
    specificFW: "5.05, 6.72 - 14.04",
    category: "linux",
    src: linuxPath + "linux-4096mb.elf",
    needsPayloadLoader: true,
    requiresInternet: true
  },
  {
    id: "Linux256mb",
    name: "Linux Loader 256MB",
    author: "ps4boot<br>ELMasry010, rmux",
    description: "Linux Loader for all consoles. Allocates 256MB VRAM.",
    specificFW: "5.05, 6.72 - 14.04",
    category: "linux",
    src: linuxPath + "linux-256mb.elf",
    needsPayloadLoader: true,
    requiresInternet: true
  },
  {
    id: "Linux128mb",
    name: "Linux Loader 128MB",
    author: "ps4boot<br>ELMasry010, rmux",
    description: "Linux Loader for all consoles. Allocates 128MB VRAM.",
    specificFW: "5.05, 6.72 - 14.04",
    category: "linux",
    src: linuxPath + "linux-128mb.elf",
    needsPayloadLoader: true,
    requiresInternet: true
  },
  {
    id: "PS4DebugNG",
    name: "PS4Debug-NG",
    author: "golden, Pharaoh2k",
    description: "Next-Gen version of ps4debug for PlayStation 4",
    specificFW: "5.05 - 14.02",
    category: "advanced",
    src: payloadsPath + "ps4debug-ng_v1.3.4.bin"
  },
  {
    id: "PUPDecrypt",
    name: "PUP Decrypt",
    author: "andy-man",
    description: "Decrypt the contents of a firmware update file (PUP) on the PS4 to a USB<br>Needs an internet connection",
    specificFW: "4.73 - latest",
    category: "advanced",
    src: payloadsPath + "ps4-pup-decrypt.bin",
    requiresInternet: true
  },
  {
    id: "ModuleDumper",
    name: "Module Dumper",
    author: "SocraticBliss",
    description: "Dumps the decrypted modules from /system, /system_ex, /update and the root of the filesystem to a USB device.",
    specificFW: "4.73 - latest",
    category: "advanced",
    src: payloadsPath + "ps4-module-dumper.bin",
    requiresInternet: true
  },
  {
    id: "KernelDumper",
    name: "Kernel Dumper",
    author: "Eversion",
    description: "Dumps the PS4 kernel.",
    specificFW: "4.73 - latest",
    category: "advanced",
    src: payloadsPath + "ps4-kernel-dumper.bin",
    requiresInternet: true
  },
  {
    id: "DisableASLR",
    name: "Disable ASLR",
    author: "Scene Collective",
    description: "Disables the ASLR (Address space layout randomization) to make working with memory easier/repeatable.",
    specificFW: "4.73 - latest",
    category: "advanced",
    src: payloadsPath + "ps4-disable-aslr.bin",
    requiresInternet: true
  },
  {
    id: "PermanentUART",
    name: "Permanent UART",
    author: "JTAG7371",
    description: "Enabled hardware based UART without a kernel patch, persists though updates.",
    specificFW: "4.73 - latest",
    category: "advanced",
    src: payloadsPath + "ps4-permanent-uart.bin"
  },
  {
    id: "RIFRenamer",
    name: "RIF Renamer",
    author: "Al Azif",
    description: "Renames 'fake' RIFs to 'free' RIFs for better HEN compatibility. Use this if your PKGs only work with Mira+HEN.",
    specificFW: "4.73 - latest",
    category: "advanced",
    src: payloadsPath + "ps4-rif-renamer.bin",
    requiresInternet: true
  },
  {
    id: "PSVue",
    name: "PlayStation Vue v1.24",
    author: "Sorny",
    description: "For setting up PlayStation Vue exploit.<br><strong>To setup Vue-After-Free, use vaf-install payload</strong>",
    specificFW: "4.73 - latest",
    category: "homebrew",
    src: homebrewPath + "PlayStationVue-base-installer.bin",
    needsPayloadLoader: true,
    requiresInternet: true
  },
  {
    id: "vaf-install-bin",
    name: "Vue-After-Slop (vaf-install)",
    author: "TheVorkMan",
    description: "Installs PlayStation Vue exploit. Uses Vue-After-Free fork.",
    specificFW: "7.00 - 13.04",
    category: "homebrew",
    src: homebrewPath + "vaf-install-slop.bin",
    needsPayloadLoader: true,
    requiresInternet: true
  },
  {
    id: "OnlineStoreInstall",
    name: "Homebrew Store",
    author: "LightningMods",
    description: "Online Installer for the PS4 Homebrew Store.",
    specificFW: "4.73 - latest",
    category: "homebrew",
    src: homebrewPath + "online-store-installer.bin",
    needsPayloadLoader: true,
    requiresInternet: true
  },
  {
    id: "ApolloSaveTool",
    name: "Apollo Save Tool",
    author: "Bucanero",
    description: "Apollo Save Tool is an application to manage save-game files on the PlayStation 4.",
    specificFW: "4.73 - latest",
    category: "homebrew",
    src: homebrewPath + "ApolloSaveToolv232.bin",
    needsPayloadLoader: true,
    requiresInternet: true
  },
  {
    id: "Itemzflow",
    name: "Itemzflow Installer",
    author: "LightningMods",
    description: "Itemzflow is a Free and Open source PS4 home menu alternative Itemzflow expands the beyond limits of Sony's ShellUI.",
    specificFW: "4.73 - latest",
    category: "homebrew",
    src: homebrewPath + "PS4-Itemzflow-v109.bin",
    needsPayloadLoader: true,
    requiresInternet: true
  },
  {
    id: "PS4Xplorer2.10",
    name: "File Xplorer 2.0",
    author: "Lapy",
    description: "A File Manager for the PlayStation 4 console.",
    specificFW: "4.73 - latest",
    category: "homebrew",
    src: homebrewPath + "PS4-Xplorer-210.bin",
    needsPayloadLoader: true,
    requiresInternet: true
  },
  {
    id: "PS4Trainer",
    name: "PS4 Trainer Website",
    author: "ps4trainer.com",
    description: "Pick your game and activate cheats online. Run WebRTE from the Tools tab first, then enter your PS4 IP on the trainer site.",
    specificFW: "",
    category: "mods",
    requiresInternet: true,
    url: "http://ps4trainer.com/Trainer/index.html"
  },
  {
    id: "TrainerOffline",
    name: "PS4 Trainer Offline",
    author: "Karo",
    description: "Offline cheat trainer with 1300+ games. Run WebRTE from the Tools tab first, then pick your game.",
    specificFW: "",
    category: "mods",
    url: "trainer/index.html"
  },
  {
    id: "OystersMenu505",
    name: "OystersMenu v1.29 (5.05)",
    author: "GamerHack",
    description: "GTA V mod menu - OystersMenu build for firmware 5.05.",
    specificFW: "5.05",
    category: "mods",
    src: modsPath + "OystersMenu-505-v1.29.bin"
  },
  {
    id: "OystersMenu672900",
    name: "OystersMenu v1.29 (6.72 / 9.00)",
    author: "GamerHack",
    description: "GTA V mod menu - OystersMenu build for firmware 6.72 and 9.00.",
    specificFW: "6.72, 9.00",
    category: "mods",
    src: modsPath + "OystersMenu-672-900-v1.29.bin"
  },
  {
    id: "WildeModz505",
    name: "WildeModz v1.33 (5.05)",
    author: "GamerHack",
    description: "GTA V mod menu - WildeModz build for firmware 5.05.",
    specificFW: "5.05",
    category: "mods",
    src: modsPath + "WildeModz-505-v1.33.bin"
  },
  {
    id: "WildeModz672",
    name: "WildeModz v1.46 (6.72)",
    author: "GamerHack",
    description: "GTA V mod menu - WildeModz build for firmware 6.72.",
    specificFW: "6.72",
    category: "mods",
    src: modsPath + "WildeModz-672-v1.46.bin"
  },
  {
    id: "WildeModz900",
    name: "WildeModz v1.47 (9.00)",
    author: "GamerHack",
    description: "GTA V mod menu - latest WildeModz build for firmware 9.00.",
    specificFW: "9.00",
    category: "mods",
    src: modsPath + "WildeModz-900-v1.47.bin"
  },
  {
    id: "BeefQueefMod147e",
    name: "BeefQueefMod Unified 147e (9.00)",
    author: "GamerHack",
    description: "GTA V mod menu - BeefQueefMod Unified build for firmware 9.00.",
    specificFW: "9.00",
    category: "mods",
    src: modsPath + "BeefQueefMod-Unified-147e.bin"
  },
  {
    id: "GtaArabicGuy133",
    name: "GTA ArabicGuy 133 (5.05 / 9.00)",
    author: "GamerHack",
    description: "GTA V ArabicGuy trainer - build 133 for firmware 5.05 and 9.00.",
    specificFW: "5.05, 9.00",
    category: "mods",
    src: modsPath + "GTA-ArabicGuy-133.bin"
  },
  {
    id: "GtaArabicGuy672",
    name: "GTA ArabicGuy 132 (6.72)",
    author: "GamerHack",
    description: "GTA V ArabicGuy trainer - build 132 for firmware 6.72.",
    specificFW: "6.72",
    category: "mods",
    src: modsPath + "GTA-ArabicGuy-672-v132.bin"
  },
  {
    id: "GtaLamance",
    name: "GTA Lamance v0.9 (5.05 / 6.72 / 9.00)",
    author: "GamerHack",
    description: "GTA V Lamance mod menu - works on firmware 5.05, 6.72 and 9.00.",
    specificFW: "5.05, 6.72, 9.00",
    category: "mods",
    src: modsPath + "GTA-Lamance-v0.9-1.38.bin"
  },
  {
    id: "OrbisToolbox505",
    name: "Orbis Toolbox (5.05)",
    author: "Scene",
    description: "Orbis Toolbox - debug and overlay toolkit for firmware 5.05.",
    specificFW: "5.05",
    category: "tools",
    src: payloadsPath + "Orbis-Toolbox-505.bin"
  },
  {
    id: "OrbisToolbox672",
    name: "Orbis Toolbox (6.72)",
    author: "Scene",
    description: "Orbis Toolbox - debug and overlay toolkit for firmware 6.72.",
    specificFW: "6.72",
    category: "tools",
    src: payloadsPath + "Orbis-Toolbox-672.bin"
  },
  {
    id: "OrbisToolbox900",
    name: "Orbis Toolbox (9.00)",
    author: "Scene",
    description: "Orbis Toolbox - debug and overlay toolkit for firmware 9.00.",
    specificFW: "9.00",
    category: "tools",
    src: payloadsPath + "Orbis-Toolbox-900.bin"
  },
  {
    id: "CheatCopy",
    name: "Cheat Copy (USB to PS4)",
    author: "Karo",
    description: "Copies cheat .json and .shn files from USB to the PS4 storage. Enable the GoldHEN Binloader in GoldHEN settings first.",
    specificFW: "5.05 - latest",
    category: "tools",
    src: payloadsPath + "CopyCH.bin"
  },
  {
    id: "HenCheats",
    name: "HEN Cheats Collection",
    author: "TeeKay87",
    description: "Searchable database of 2300+ GoldHEN and etaHEN cheat files for PS4 and PS5 - download the exact version for your game.",
    specificFW: "",
    category: "tools",
    requiresInternet: true,
    url: "https://hencheats.vercel.app/"
  },
  {
    id: "PkgInstaller",
    name: "Remote PKG Installer",
    author: "GoldHEN",
    description: "Send a direct PKG download URL to your PS4 over LAN (port 12800) - the console downloads and installs it in the background.",
    specificFW: "",
    category: "tools"
  },
  {
    id: "ParentalControls",
    name: "Parental Controls",
    author: "GamerHack",
    description: "Shows the parental-controls passcode notification (0000 means no passcode is set).",
    specificFW: "5.05",
    category: "tools",
    src: payloadsPath + "parental-controls.bin"
  },
  {
    id: "ToDex505",
    name: "ToDex (5.05)",
    author: "GamerHack",
    description: "Enables TestKit debugging functions on firmware 5.05.",
    specificFW: "5.05",
    category: "tools",
    src: payloadsPath + "todex-505.bin"
  },
  {
    id: "ToDex672",
    name: "ToDex (6.72)",
    author: "GamerHack",
    description: "Enables TestKit debugging functions on firmware 6.72.",
    specificFW: "6.72",
    category: "tools",
    src: payloadsPath + "todex-672.bin"
  },
  {
    id: "ToDex900",
    name: "ToDex (9.00)",
    author: "GamerHack",
    description: "Enables TestKit debugging functions on firmware 9.00.",
    specificFW: "9.00",
    category: "tools",
    src: payloadsPath + "todex-900.bin"
  },
  {
    id: "AvatarBackup",
    name: "Avatar Backup (6.72)",
    author: "GamerHack",
    description: "Back up PS4 avatar data before restoring or changing it.",
    specificFW: "6.72",
    category: "tools",
    src: payloadsPath + "pl_AvatarBackup.bin"
  },
  {
    id: "AvatarRestore",
    name: "Avatar Restore (6.72)",
    author: "GamerHack",
    description: "Restore previously backed-up PS4 avatar data.",
    specificFW: "6.72",
    category: "tools",
    src: payloadsPath + "pl_AvatarRestore.bin"
  },
  {
    id: "DBbackup",
    name: "Database Backup (6.72)",
    author: "GamerHack",
    description: "Back up the PS4 system database.",
    specificFW: "6.72",
    category: "tools",
    src: payloadsPath + "pl_DBbackup.bin"
  },
  {
    id: "DBrestore",
    name: "Database Restore (6.72)",
    author: "GamerHack",
    description: "Restore the PS4 system database from a backup.",
    specificFW: "6.72",
    category: "tools",
    src: payloadsPath + "pl_DBrestore.bin"
  },
  {
    id: "HddBackup",
    name: "HDD Backup (6.72)",
    author: "GamerHack",
    description: "Back up PS4 HDD information.",
    specificFW: "6.72",
    category: "tools",
    src: payloadsPath + "pl_HDD_Backup.bin"
  },
  {
    id: "HddRestore",
    name: "HDD Restore (6.72)",
    author: "GamerHack",
    description: "Restore PS4 HDD information from a backup.",
    specificFW: "6.72",
    category: "tools",
    src: payloadsPath + "pl_HDD_Restore.bin"
  },
  {
    id: "SaveDataBackup",
    name: "Save Data Backup (6.72)",
    author: "GamerHack",
    description: "Back up PS4 savedata.",
    specificFW: "6.72",
    category: "tools",
    src: payloadsPath + "pl_SaveDataBackup.bin"
  },
  {
    id: "SaveDataRestore",
    name: "Save Data Restore (6.72)",
    author: "GamerHack",
    description: "Restore PS4 savedata from a backup.",
    specificFW: "6.72",
    category: "tools",
    src: payloadsPath + "pl_SaveDataRestore.bin"
  },
  {
    id: "TrophyBackup",
    name: "Trophy Backup (6.72)",
    author: "GamerHack",
    description: "Back up PS4 trophies.",
    specificFW: "6.72",
    category: "tools",
    src: payloadsPath + "pl_TrophyBackup.bin"
  },
  {
    id: "TrophyRestore",
    name: "Trophy Restore (6.72)",
    author: "GamerHack",
    description: "Restore PS4 trophies from a backup.",
    specificFW: "6.72",
    category: "tools",
    src: payloadsPath + "pl_TrophyRestore.bin"
  },
  {
    id: "OfflineCacheBackup",
    name: "Offline Cache Backup (6.72)",
    author: "GamerHack",
    description: "Back up the offline AppCache data of the host page.",
    specificFW: "6.72",
    category: "tools",
    src: payloadsPath + "pl_OfflineCacheBackup.bin"
  },
  {
    id: "OfflineCacheRestore",
    name: "Offline Cache Restore (6.72)",
    author: "GamerHack",
    description: "Restore the offline AppCache data of the host page.",
    specificFW: "6.72",
    category: "tools",
    src: payloadsPath + "pl_OfflineCacheRestore.bin"
  },
  {
    id: "Mira672",
    name: "Mira HEN (6.72)",
    author: "Mira Team",
    description: "Mira HEN alternative jailbreak payload for firmware 6.72.",
    specificFW: "6.72",
    category: "tools",
    src: "./includes/payloads/HEN/Mira-672.bin"
  }
];

// Arabic overrides for payload cards (name/description). English stays the source.
var payloadsAr = {
  "FTP": { "description": "يفعّل خادم FTP لنقل الملفات." },
  "ExploitBinLoader": { "description": "يشغّل خادم BinLoader على المنفذ 9020 لإرسال حمولات bin." },
  "ElfLoader": { "description": "يشغّل خادم Elf Loader على المنفذ 9021 لاستقبال حمولات ELF." },
  "DisableUpdates": { "name": "تعطيل التحديثات", "description": "يعطّل تحديثات النظام التلقائية." },
  "EnableUpdates": { "name": "تفعيل التحديثات", "description": "يعيد تفعيل تحديثات النظام التلقائية." },
  "DBRebuilder": { "name": "إعادة بناء قاعدة البيانات", "description": "يعيد بناء قاعدة بيانات FPKG في PS4 لإرجاع أيقونات التطبيقات المنزلية للشاشة الرئيسية." },
  "DetectSouthbridge": { "name": "كشف Southbridge", "description": "يكتشف شريحة Southbridge في جهازك. مفيد لإعداد لينكس على PS4." },
  "EnableBrowser": { "name": "تفعيل المتصفح", "description": "يفعّل المتصفح نهائياً بدون الحاجة لتسجيل الدخول إلى PSN." },
  "FanThreshold": { "name": "سرعة المراوح", "description": "يضبط ملف تبريد المروحة على جهاز PlayStation 4." },
  "WebSrv": { "name": "خادم ويب PS4", "description": "يشغّل خادم ويب على المنفذ 80 على الـ PS4 لتحميل الحمولات من أجهزة خارجية مباشرة." },
  "NpFakeSignin": { "name": "تسجيل دخول PSN وهمي", "description": "يضبط حالة PSN على 'تم تسجيل الدخول'، يُستخدم بعد التفعيل الوهمي. مفيد لـ vue بعد free." },
  "BackupDB": { "name": "نسخ احتياطي للقاعدة", "description": "ينسخ قواعد بيانات PS4 والتراخيص وبيانات المستخدم. قد لا يفيد لو اضطررت لإعادة التهيئة لأن المفاتيح قد تتغير." },
  "RestoreDB": { "name": "استعادة القاعدة", "description": "يستعيد البيانات المحفوظة من حمولة النسخ الاحتياطي." },
  "ExitIDU": { "name": "الخروج من وضع IDU", "description": "يخرج من وضع IDU ويعيد تشغيل الجهاز." },
  "WebRTE": { "description": "محرك التمارين الفوري عبر الويب (مطلوب لتشغيل Trainer)." },
  "HistoryBlocker": { "name": "حظر السجل", "description": "يمنع المتصفح من تذكّر آخر صفحة والعودة إليها عند التشغيل. شغّله مرة ثانية للتفعيل/التعطيل." },
  "App2USB": { "description": "ينقل التطبيقات المثبتة إلى قرص USB خارجي (غير رسمي)." },
  "Linux512mb": { "name": "Linux Loader 512MB (موصى به)", "description": "محمل لينكس لكل الأجهزة. موصى به - يعمل بثبات على أحدث النوى مع VRAM ديناميكي (GTT).<br>يخصص 512MB من VRAM." },
  "Linux1024mb": { "name": "Linux Loader 1GB", "description": "محمل لينكس لكل الأجهزة. يخصص 1GB من VRAM." },
  "Linux2048mb": { "name": "Linux Loader 2GB", "description": "محمل لينكس لكل الأجهزة. يخصص 2GB من VRAM." },
  "Linux2560mb": { "name": "Linux Loader 2.5GB", "description": "محمل لينكس لكل الأجهزة. يخصص 2.5GB من VRAM." },
  "Linux3072mb": { "name": "Linux Loader 3GB", "description": "محمل لينكس لكل الأجهزة. يخصص 3GB من VRAM." },
  "Linux4096mb": { "name": "Linux Loader 4GB", "description": "محمل لينكس لكل الأجهزة. يخصص 4GB من VRAM." },
  "Linux256mb": { "name": "Linux Loader 256MB", "description": "محمل لينكس لكل الأجهزة. يخصص 256MB من VRAM." },
  "Linux128mb": { "name": "Linux Loader 128MB", "description": "محمل لينكس لكل الأجهزة. يخصص 128MB من VRAM." },
  "PS4DebugNG": { "description": "النسخة الجديدة من ps4debug لـ PlayStation 4." },
  "PUPDecrypt": { "name": "فك تشفير PUP", "description": "يفك تشفير محتوى ملف تحديث الفيرموير (PUP) على الـ PS4 إلى USB.<br>يتطلب اتصالاً بالإنترنت." },
  "ModuleDumper": { "name": "نسخ الوحدات", "description": "يستخرج الوحدات المفكوكة التشفير من /system و/system_ex و/update وجذر نظام الملفات إلى قرص USB." },
  "KernelDumper": { "name": "نسخ النواة", "description": "ينسخ نواة الـ PS4." },
  "DisableASLR": { "name": "تعطيل ASLR", "description": "يعطّل عشوائية توزيع العناوين في الذاكرة (ASLR) لتسهيل العمل المتكرر مع الذاكرة." },
  "PermanentUART": { "name": "UART دائم", "description": "يفعّل UART عبر العتاد بدون تعديل النواة، ويبقى بعد التحديثات." },
  "RIFRenamer": { "name": "إعادة تسمية RIF", "description": "يحوّل ملفات RIF 'المزيفة' إلى 'حرة' لتوافق أفضل مع HEN. استخدمه لو حزم PKG تعمل فقط مع Mira+HEN." },
  "PSVue": { "name": "PlayStation Vue v1.24", "description": "لإعداد ثغرة PlayStation Vue.<br><strong>لإعداد Vue-After-Free استخدم حمولة vaf-install</strong>" },
  "vaf-install-bin": { "name": "Vue-After-Slop (vaf-install)", "description": "يثبّت ثغرة PlayStation Vue. يستخدم تفرّع Vue-After-Free." },
  "OnlineStoreInstall": { "name": "متجر Homebrew", "description": "مثبّت أونلاين لمتجر Homebrew على PS4." },
  "ApolloSaveTool": { "description": "تطبيق لإدارة ملفات الحفظ (save-game) على PlayStation 4." },
  "Itemzflow": { "description": "Itemzflow قائمة PS4 رئيسية بديلة مجانية ومفتوحة المصدر توسّع ما وراء حدود ShellUI من سوني." },
  "PS4Xplorer2.10": { "name": "File Xplorer 2.0", "description": "مدير ملفات لجهاز PlayStation 4." },
  "PS4Trainer": { "name": "موقع PS4 Trainer", "description": "اختر لعبتك وفعّل الكودات أونلاين. شغّل WebRTE من تاب الأدوات أولاً ثم أدخل IP الـ PS4 في الموقع." },
  "TrainerOffline": { "description": "ترينر كودات أوفلاين مع أكثر من 1300 لعبة. شغّل WebRTE من تاب الأدوات أولاً ثم اختر لعبتك." },
  "OystersMenu505": { "description": "قائمة تعديل GTA V - نسخة OystersMenu لفيرموير 5.05." },
  "OystersMenu672900": { "description": "قائمة تعديل GTA V - نسخة OystersMenu لفيرموير 6.72 و9.00." },
  "WildeModz505": { "description": "قائمة تعديل GTA V - نسخة WildeModz لفيرموير 5.05." },
  "WildeModz672": { "description": "قائمة تعديل GTA V - نسخة WildeModz لفيرموير 6.72." },
  "WildeModz900": { "description": "قائمة تعديل GTA V - أحدث نسخة WildeModz لفيرموير 9.00." },
  "BeefQueefMod147e": { "description": "قائمة تعديل GTA V - نسخة BeefQueefMod Unified لفيرموير 9.00." },
  "GtaArabicGuy133": { "description": "ترينر GTA V ArabicGuy - إصدار 133 لفيرموير 5.05 و9.00." },
  "GtaArabicGuy672": { "description": "ترينر GTA V ArabicGuy - إصدار 132 لفيرموير 6.72." },
  "GtaLamance": { "description": "قائمة تعديل GTA V Lamance - تعمل على فيرموير 5.05 و6.72 و9.00." },
  "OrbisToolbox505": { "description": "صندوق أدوات تصحيح وطبقات شفافة (overlay) لفيرموير 5.05." },
  "OrbisToolbox672": { "description": "صندوق أدوات تصحيح وطبقات شفافة (overlay) لفيرموير 6.72." },
  "OrbisToolbox900": { "description": "صندوق أدوات تصحيح وطبقات شفافة (overlay) لفيرموير 9.00." },
  "CheatCopy": { "name": "نسخ الكودات (USB إلى PS4)", "description": "ينسخ ملفات الكودات .json و.shn من USB إلى ذاكرة PS4. فعّل GoldHEN Binloader في إعدادات GoldHEN أولاً." },
  "HenCheats": { "name": "مجموعة كودات HEN", "description": "قاعدة بحث لأكثر من 2300 ملف كودات GoldHEN وetaHEN لـ PS4 وPS5 - نزّل النسخة الدقيقة للعبتك." },
  "PkgInstaller": { "name": "مثبّت PKG عن بعد", "description": "يرسل رابط PKG مباشر إلى PS4 عبر الشبكة المحلية (المنفذ 12800) - الجهاز ينزّل ويثبّت في الخلفية." },
  "ParentalControls": { "name": "الرقابة الأبوية", "description": "يعرض إشعار رمز الرقابة الأبوية (0000 يعني لا يوجد رمز)." },
  "ToDex505": { "description": "يفعّل وظائف تصحيح TestKit على فيرموير 5.05." },
  "ToDex672": { "description": "يفعّل وظائف تصحيح TestKit على فيرموير 6.72." },
  "ToDex900": { "description": "يفعّل وظائف تصحيح TestKit على فيرموير 9.00." },
  "AvatarBackup": { "name": "نسخ الصور الرمزية (6.72)", "description": "ينسخ بيانات الصورة الرمزية قبل استعادتها أو تغييرها." },
  "AvatarRestore": { "name": "استعادة الصور الرمزية (6.72)", "description": "يستعيد بيانات الصورة الرمزية المنسوخة سابقاً." },
  "DBbackup": { "name": "نسخ قاعدة البيانات (6.72)", "description": "ينسخ قاعدة بيانات نظام PS4." },
  "DBrestore": { "name": "استعادة قاعدة البيانات (6.72)", "description": "يستعيد قاعدة بيانات نظام PS4 من نسخة احتياطية." },
  "HddBackup": { "name": "نسخ معلومات القرص (6.72)", "description": "ينسخ معلومات قرص HDD الخاص بالـ PS4." },
  "HddRestore": { "name": "استعادة معلومات القرص (6.72)", "description": "يستعيد معلومات قرص HDD من نسخة احتياطية." },
  "SaveDataBackup": { "name": "نسخ بيانات الحفظ (6.72)", "description": "ينسخ بيانات الحفظ (savedata)." },
  "SaveDataRestore": { "name": "استعادة بيانات الحفظ (6.72)", "description": "يستعيد بيانات الحفظ من نسخة احتياطية." },
  "TrophyBackup": { "name": "نسخ التروفي (6.72)", "description": "ينسخ جوائز التروفي." },
  "TrophyRestore": { "name": "استعادة التروفي (6.72)", "description": "يستعيد جوائز التروفي من نسخة احتياطية." },
  "OfflineCacheBackup": { "name": "نسخ الكاش الأوفلاين (6.72)", "description": "ينسخ بيانات AppCache الأوفلاين لصفحة الهوست." },
  "OfflineCacheRestore": { "name": "استعادة الكاش الأوفلاين (6.72)", "description": "يستعيد بيانات AppCache الأوفلاين لصفحة الهوست." },
  "Mira672": { "description": "حمولة اختراق بديلة Mira HEN لفيرموير 6.72." }
};

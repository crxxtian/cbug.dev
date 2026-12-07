const { execFileSync } = require("node:child_process");

execFileSync(
  "powershell.exe",
  [
    "-NoProfile",
    "-Command",
    'Add-Type -AssemblyName System.Windows.Forms; [System.Windows.Forms.MessageBox]::Show("surprise!")'
  ],
  { stdio: "inherit" }
);

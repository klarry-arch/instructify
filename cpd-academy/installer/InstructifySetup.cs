using System;
using System.Diagnostics;
using System.Drawing;
using System.IO;
using System.IO.Compression;
using System.Reflection;
using System.Windows.Forms;
using Microsoft.Win32;

namespace InstructifyCPDAcademySetup
{
    public class SetupForm : Form
    {
        private readonly string _installDir;
        private readonly CheckBox _chkDesktop;
        private readonly CheckBox _chkLaunch;
        private readonly ProgressBar _progress;
        private readonly Label _statusLabel;
        private readonly Button _btnInstall;
        private readonly Button _btnCancel;

        public SetupForm()
        {
            _installDir = Path.Combine(
                Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),
                "Instructify CPD Academy"
            );

            Text = "Instructify CPD Academy — Setup";
            Size = new Size(540, 410);
            StartPosition = FormStartPosition.CenterScreen;
            FormBorderStyle = FormBorderStyle.FixedDialog;
            MaximizeBox = false;
            BackColor = Color.FromArgb(246, 248, 252);
            Font = new Font("Segoe UI", 9.5f);
            try { Icon = Icon.ExtractAssociatedIcon(Application.ExecutablePath); } catch { }

            // Deep Navy Header Banner (#0D306F)
            Panel header = new Panel
            {
                Dock = DockStyle.Top,
                Height = 104,
                BackColor = Color.FromArgb(13, 48, 111)
            };

            PictureBox logoBox = new PictureBox
            {
                Size = new Size(64, 64),
                Location = new Point(24, 20),
                SizeMode = PictureBoxSizeMode.StretchImage
            };
            try { logoBox.Image = Icon.ExtractAssociatedIcon(Application.ExecutablePath).ToBitmap(); } catch { }

            Label title = new Label
            {
                Text = "INSTRUCTIFY CPD ACADEMY",
                ForeColor = Color.White,
                Font = new Font("Segoe UI", 14.5f, FontStyle.Bold),
                AutoSize = true,
                Location = new Point(104, 24)
            };

            Label subtitle = new Label
            {
                Text = "Empowering Teachers Through Digital Skills  •  Windows Desktop App v1.0",
                ForeColor = Color.FromArgb(220, 234, 255),
                Font = new Font("Segoe UI", 9f),
                AutoSize = true,
                Location = new Point(105, 56)
            };

            header.Controls.Add(logoBox);
            header.Controls.Add(title);
            header.Controls.Add(subtitle);

            // Gold Accent Ribbon (#FFC928)
            Panel ribbon = new Panel
            {
                Dock = DockStyle.Top,
                Height = 5,
                BackColor = Color.FromArgb(255, 201, 40)
            };

            Label intro = new Label
            {
                Text = "This wizard installs Instructify CPD Academy on your Windows computer with offline access to Digital Literacy, ICT Integration, and AI for Educators courses.",
                Location = new Point(26, 126),
                Size = new Size(474, 48),
                ForeColor = Color.FromArgb(23, 32, 51)
            };

            Label destLbl = new Label
            {
                Text = "Install Location: " + _installDir,
                Location = new Point(26, 180),
                Size = new Size(474, 24),
                ForeColor = Color.FromArgb(88, 97, 116),
                Font = new Font("Segoe UI", 8.5f)
            };

            _chkDesktop = new CheckBox
            {
                Text = "Create a Desktop shortcut with the Instructify CPD icon",
                Checked = true,
                AutoSize = true,
                Location = new Point(28, 212),
                ForeColor = Color.FromArgb(23, 32, 51)
            };

            _chkLaunch = new CheckBox
            {
                Text = "Launch Instructify CPD Academy right after installation",
                Checked = true,
                AutoSize = true,
                Location = new Point(28, 240),
                ForeColor = Color.FromArgb(23, 32, 51)
            };

            _progress = new ProgressBar
            {
                Location = new Point(26, 278),
                Size = new Size(472, 18),
                Style = ProgressBarStyle.Continuous
            };

            _statusLabel = new Label
            {
                Text = "Ready to install. No administrator password required.",
                Location = new Point(26, 302),
                Size = new Size(472, 20),
                ForeColor = Color.FromArgb(88, 97, 116),
                Font = new Font("Segoe UI", 8.5f)
            };

            _btnInstall = new Button
            {
                Text = "Install Now",
                Location = new Point(346, 328),
                Size = new Size(152, 36),
                BackColor = Color.FromArgb(255, 201, 40),
                ForeColor = Color.FromArgb(23, 32, 51),
                FlatStyle = FlatStyle.Flat,
                Font = new Font("Segoe UI", 9.5f, FontStyle.Bold),
                Cursor = Cursors.Hand
            };
            _btnInstall.FlatAppearance.BorderSize = 0;
            _btnInstall.Click += OnInstallClick;

            _btnCancel = new Button
            {
                Text = "Cancel",
                Location = new Point(242, 328),
                Size = new Size(94, 36),
                BackColor = Color.White,
                ForeColor = Color.FromArgb(22, 82, 184),
                FlatStyle = FlatStyle.Flat,
                Font = new Font("Segoe UI", 9.5f, FontStyle.Bold),
                Cursor = Cursors.Hand
            };
            _btnCancel.FlatAppearance.BorderColor = Color.FromArgb(22, 82, 184);
            _btnCancel.Click += (s, e) => Close();

            Controls.Add(_btnCancel);
            Controls.Add(_btnInstall);
            Controls.Add(_statusLabel);
            Controls.Add(_progress);
            Controls.Add(_chkLaunch);
            Controls.Add(_chkDesktop);
            Controls.Add(destLbl);
            Controls.Add(intro);
            Controls.Add(ribbon);
            Controls.Add(header);
        }

        private void OnInstallClick(object sender, EventArgs e)
        {
            _btnInstall.Enabled = false;
            _btnCancel.Enabled = false;
            try
            {
                _statusLabel.Text = "Closing any running academy instance...";
                _progress.Value = 15;
                Application.DoEvents();

                foreach (Process p in Process.GetProcessesByName("Instructify-CPD-Academy"))
                {
                    try { p.Kill(); p.WaitForExit(3000); } catch { }
                }

                Directory.CreateDirectory(_installDir);
                string appDir = Path.Combine(_installDir, "app");
                if (Directory.Exists(appDir)) Directory.Delete(appDir, true);

                _statusLabel.Text = "Extracting Instructify CPD Academy files...";
                _progress.Value = 45;
                Application.DoEvents();

                string tempZip = Path.Combine(Path.GetTempPath(), "instructify-cpd-payload-" + Guid.NewGuid().ToString("N") + ".zip");
                using (Stream resStream = Assembly.GetExecutingAssembly().GetManifestResourceStream("payload.zip"))
                {
                    if (resStream == null) throw new Exception("Embedded application payload not found.");
                    using (FileStream fs = File.Create(tempZip))
                    {
                        resStream.CopyTo(fs);
                    }
                }

                using (ZipArchive archive = ZipFile.OpenRead(tempZip))
                {
                    foreach (ZipArchiveEntry entry in archive.Entries)
                    {
                        string destPath = Path.Combine(_installDir, entry.FullName);
                        if (string.IsNullOrEmpty(entry.Name))
                        {
                            Directory.CreateDirectory(destPath);
                        }
                        else
                        {
                            Directory.CreateDirectory(Path.GetDirectoryName(destPath));
                            entry.ExtractToFile(destPath, true);
                        }
                    }
                }
                try { File.Delete(tempZip); } catch { }

                // Copy self as uninstaller
                string uninstallerPath = Path.Combine(_installDir, "Uninstall.exe");
                File.Copy(Application.ExecutablePath, uninstallerPath, true);

                _statusLabel.Text = "Creating Start Menu and Desktop shortcuts...";
                _progress.Value = 75;
                Application.DoEvents();

                string exePath = Path.Combine(_installDir, "Instructify-CPD-Academy.exe");
                string icoPath = Path.Combine(_installDir, "instructify-cpd.ico");

                string startMenuDir = Path.Combine(
                    Environment.GetFolderPath(Environment.SpecialFolder.Programs),
                    "Instructify CPD Academy"
                );
                Directory.CreateDirectory(startMenuDir);
                CreateShortcut(Path.Combine(startMenuDir, "Instructify CPD Academy.lnk"), exePath, _installDir, icoPath, "Instructify CPD Academy — Empowering Teachers Through Digital Skills");

                if (_chkDesktop.Checked)
                {
                    string desktop = Environment.GetFolderPath(Environment.SpecialFolder.DesktopDirectory);
                    CreateShortcut(Path.Combine(desktop, "Instructify CPD Academy.lnk"), exePath, _installDir, icoPath, "Instructify CPD Academy — Empowering Teachers Through Digital Skills");
                }

                RegisterUninstaller(uninstallerPath, icoPath);

                _progress.Value = 100;
                _statusLabel.Text = "Installation complete!";
                Application.DoEvents();

                if (_chkLaunch.Checked && File.Exists(exePath))
                {
                    Process.Start(new ProcessStartInfo { FileName = exePath, WorkingDirectory = _installDir, UseShellExecute = true });
                }

                MessageBox.Show(
                    "Instructify CPD Academy has been installed successfully!\n\nYou can launch it anytime from your Desktop or Start Menu.",
                    "Installation Complete",
                    MessageBoxButtons.OK,
                    MessageBoxIcon.Information
                );
                Close();
            }
            catch (Exception ex)
            {
                MessageBox.Show("Installation failed: " + ex.Message, "Setup Error", MessageBoxButtons.OK, MessageBoxIcon.Error);
                _btnInstall.Enabled = true;
                _btnCancel.Enabled = true;
            }
        }

        private static void CreateShortcut(string lnkPath, string targetPath, string workingDir, string iconPath, string description)
        {
            Type shellType = Type.GetTypeFromProgID("WScript.Shell");
            dynamic shell = Activator.CreateInstance(shellType);
            dynamic shortcut = shell.CreateShortcut(lnkPath);
            shortcut.TargetPath = targetPath;
            shortcut.WorkingDirectory = workingDir;
            shortcut.IconLocation = iconPath + ",0";
            shortcut.Description = description;
            shortcut.Save();
        }

        private void RegisterUninstaller(string uninstallerPath, string icoPath)
        {
            using (RegistryKey key = Registry.CurrentUser.CreateSubKey(@"Software\Microsoft\Windows\CurrentVersion\Uninstall\InstructifyCPDAcademy"))
            {
                if (key == null) return;
                key.SetValue("DisplayName", "Instructify CPD Academy");
                key.SetValue("DisplayVersion", "1.0.0");
                key.SetValue("Publisher", "Instructify Kenya");
                key.SetValue("DisplayIcon", icoPath);
                key.SetValue("InstallLocation", _installDir);
                key.SetValue("UninstallString", "\"" + uninstallerPath + "\" /uninstall");
                key.SetValue("NoModify", 1, RegistryValueKind.DWord);
                key.SetValue("NoRepair", 1, RegistryValueKind.DWord);
            }
        }

        public static void RunUninstall()
        {
            DialogResult confirm = MessageBox.Show(
                "Remove Instructify CPD Academy and its shortcuts from this computer?",
                "Uninstall Instructify CPD Academy",
                MessageBoxButtons.YesNo,
                MessageBoxIcon.Question
            );
            if (confirm != DialogResult.Yes) return;

            string installDir = Path.Combine(
                Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),
                "Instructify CPD Academy"
            );

            try
            {
                string desktopLnk = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.DesktopDirectory), "Instructify CPD Academy.lnk");
                if (File.Exists(desktopLnk)) File.Delete(desktopLnk);

                string startMenuDir = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.Programs), "Instructify CPD Academy");
                if (Directory.Exists(startMenuDir)) Directory.Delete(startMenuDir, true);

                Registry.CurrentUser.DeleteSubKeyTree(@"Software\Microsoft\Windows\CurrentVersion\Uninstall\InstructifyCPDAcademy", false);

                // Schedule cleanup of installDir after this process exits
                Process.Start(new ProcessStartInfo
                {
                    FileName = "cmd.exe",
                    Arguments = "/C ping 127.0.0.1 -n 3 > nul & rd /S /Q \"" + installDir + "\"",
                    WindowStyle = ProcessWindowStyle.Hidden,
                    CreateNoWindow = true
                });

                MessageBox.Show("Instructify CPD Academy has been uninstalled.", "Uninstall Complete", MessageBoxButtons.OK, MessageBoxIcon.Information);
            }
            catch (Exception ex)
            {
                MessageBox.Show("Uninstall encountered an issue: " + ex.Message, "Uninstall Error", MessageBoxButtons.OK, MessageBoxIcon.Error);
            }
        }

        [STAThread]
        public static void Main(string[] args)
        {
            Application.EnableVisualStyles();
            Application.SetCompatibleTextRenderingDefault(false);
            if (args.Length > 0 && string.Equals(args[0], "/uninstall", StringComparison.OrdinalIgnoreCase))
            {
                RunUninstall();
                return;
            }
            Application.Run(new SetupForm());
        }
    }
}

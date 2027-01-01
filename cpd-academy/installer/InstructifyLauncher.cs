using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Drawing;
using System.IO;
using System.Net;
using System.Net.Sockets;
using System.Threading;
using System.Windows.Forms;

namespace InstructifyCPDAcademy
{
    internal static class Program
    {
        private static HttpListener _listener;
        private static string _webRoot;
        private static string _baseUrl;
        private static volatile bool _running = true;

        private static readonly Dictionary<string, string> MimeTypes = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase)
        {
            { ".html", "text/html; charset=utf-8" },
            { ".js", "application/javascript; charset=utf-8" },
            { ".mjs", "application/javascript; charset=utf-8" },
            { ".css", "text/css; charset=utf-8" },
            { ".json", "application/json; charset=utf-8" },
            { ".webmanifest", "application/manifest+json; charset=utf-8" },
            { ".svg", "image/svg+xml" },
            { ".png", "image/png" },
            { ".jpg", "image/jpeg" },
            { ".jpeg", "image/jpeg" },
            { ".webp", "image/webp" },
            { ".ico", "image/x-icon" },
            { ".woff2", "font/woff2" },
            { ".woff", "font/woff" }
        };

        [STAThread]
        private static void Main()
        {
            Application.EnableVisualStyles();
            Application.SetCompatibleTextRenderingDefault(false);

            string baseDir = AppDomain.CurrentDomain.BaseDirectory;
            _webRoot = Path.Combine(baseDir, "app");
            if (!Directory.Exists(_webRoot))
            {
                MessageBox.Show(
                    "Application files were not found. Please reinstall Instructify CPD Academy.",
                    "Instructify CPD Academy",
                    MessageBoxButtons.OK,
                    MessageBoxIcon.Error
                );
                return;
            }

            int port = GetFreeTcpPort();
            _baseUrl = "http://127.0.0.1:" + port + "/";

            _listener = new HttpListener();
            _listener.Prefixes.Add(_baseUrl);
            try
            {
                _listener.Start();
            }
            catch (Exception ex)
            {
                MessageBox.Show("Unable to start local academy server: " + ex.Message, "Instructify CPD Academy", MessageBoxButtons.OK, MessageBoxIcon.Error);
                return;
            }

            Thread serverThread = new Thread(ServeLoop) { IsBackground = true };
            serverThread.Start();

            // System tray icon for instant reopen / clean exit
            NotifyIcon tray = new NotifyIcon();
            string icoFile = Path.Combine(baseDir, "instructify-cpd.ico");
            tray.Icon = File.Exists(icoFile) ? new Icon(icoFile) : Icon.ExtractAssociatedIcon(Application.ExecutablePath);
            tray.Text = "Instructify CPD Academy";
            tray.Visible = true;

            ContextMenuStrip menu = new ContextMenuStrip();
            menu.Items.Add("Open Instructify CPD Academy", null, (s, e) => OpenAppWindow(baseDir));
            menu.Items.Add(new ToolStripSeparator());
            menu.Items.Add("Exit Academy", null, (s, e) =>
            {
                _running = false;
                try { _listener.Stop(); } catch { }
                tray.Visible = false;
                Application.Exit();
            });
            tray.ContextMenuStrip = menu;
            tray.DoubleClick += (s, e) => OpenAppWindow(baseDir);

            Process appProc = OpenAppWindow(baseDir);
            if (appProc != null)
            {
                appProc.EnableRaisingEvents = true;
                appProc.Exited += (s, e) =>
                {
                    _running = false;
                    try { _listener.Stop(); } catch { }
                    try { tray.Visible = false; } catch { }
                    Application.Exit();
                };
            }

            Application.Run();
        }

        private static Process OpenAppWindow(string baseDir)
        {
            string profileDir = Path.Combine(baseDir, "profile");
            Directory.CreateDirectory(profileDir);

            string[] browserCandidates =
            {
                Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFilesX86), @"Microsoft\Edge\Application\msedge.exe"),
                Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles), @"Microsoft\Edge\Application\msedge.exe"),
                Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles), @"Google\Chrome\Application\chrome.exe"),
                Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFilesX86), @"Google\Chrome\Application\chrome.exe"),
                Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), @"Google\Chrome\Application\chrome.exe")
            };

            foreach (string browser in browserCandidates)
            {
                if (File.Exists(browser))
                {
                    try
                    {
                        ProcessStartInfo psi = new ProcessStartInfo
                        {
                            FileName = browser,
                            Arguments = string.Format("--app=\"{0}\" --user-data-dir=\"{1}\" --window-size=1280,820", _baseUrl, profileDir),
                            UseShellExecute = false
                        };
                        return Process.Start(psi);
                    }
                    catch { }
                }
            }

            Process.Start(new ProcessStartInfo { FileName = _baseUrl, UseShellExecute = true });
            return null;
        }

        private static int GetFreeTcpPort()
        {
            TcpListener l = new TcpListener(IPAddress.Loopback, 0);
            l.Start();
            int port = ((IPEndPoint)l.LocalEndpoint).Port;
            l.Stop();
            return port;
        }

        private static void ServeLoop()
        {
            while (_running)
            {
                try
                {
                    HttpListenerContext ctx = _listener.GetContext();
                    ThreadPool.QueueUserWorkItem(_ => HandleRequest(ctx));
                }
                catch
                {
                    if (!_running) break;
                }
            }
        }

        private static void HandleRequest(HttpListenerContext ctx)
        {
            try
            {
                string rawPath = ctx.Request.Url.AbsolutePath;
                if (string.IsNullOrEmpty(rawPath) || rawPath == "/") rawPath = "/index.html";
                string relPath = Uri.UnescapeDataString(rawPath.TrimStart('/')).Replace('/', Path.DirectorySeparatorChar);
                string fullPath = Path.GetFullPath(Path.Combine(_webRoot, relPath));

                if (!fullPath.StartsWith(_webRoot, StringComparison.OrdinalIgnoreCase) || !File.Exists(fullPath))
                {
                    fullPath = Path.Combine(_webRoot, "index.html");
                }

                string ext = Path.GetExtension(fullPath);
                string mime;
                if (!MimeTypes.TryGetValue(ext, out mime)) mime = "application/octet-stream";

                byte[] data = File.ReadAllBytes(fullPath);
                ctx.Response.StatusCode = 200;
                ctx.Response.ContentType = mime;
                ctx.Response.ContentLength64 = data.Length;
                ctx.Response.OutputStream.Write(data, 0, data.Length);
                ctx.Response.OutputStream.Close();
            }
            catch
            {
                try { ctx.Response.StatusCode = 500; ctx.Response.Close(); } catch { }
            }
        }
    }
}

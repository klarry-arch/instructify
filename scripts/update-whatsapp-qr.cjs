/* ============================================================
   INSTRUCTIFY KENYA — BRANDED WHATSAPP CHANNEL QR GENERATOR
   Generates real scannable SVG and 600x600 PNG QR codes with
   the centered Instructify iK emblem (Error Correction Level H):
     - assets/images/whatsapp-channel-qr.svg
     - assets/images/whatsapp-channel-qr.png
   Usage:
     node scripts/update-whatsapp-qr.cjs
     node scripts/update-whatsapp-qr.cjs "https://whatsapp.com/channel/YOUR_CODE"
   ============================================================ */

const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const QRCode = require('qrcode');

const ROOT = path.resolve(__dirname, '..');
const CONFIG_PATH = path.join(ROOT, 'js', 'whatsapp-channel-config.js');
const SVG_OUT = path.join(ROOT, 'assets', 'images', 'whatsapp-channel-qr.svg');
const PNG_OUT = path.join(ROOT, 'assets', 'images', 'whatsapp-channel-qr.png');
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

function embedIkBadgeInSvg(rawSvg) {
  const vbMatch = rawSvg.match(/viewBox="0 0 (\d+(?:\.\d+)?) (\d+(?:\.\d+)?)"/);
  const size = vbMatch ? parseFloat(vbMatch[1]) : 41;

  // Keep centered badge to ~21.5% width/height (~4.6% of total area) — well inside 30% Level-H budget
  const badgeSize = Number((size * 0.225).toFixed(3));
  const badgeXY = Number(((size - badgeSize) / 2).toFixed(3));
  const badgeRadius = Number((badgeSize * 0.22).toFixed(3));
  const strokeW = Number((size * 0.008).toFixed(3));

  // Center the 90x106 pure-vector iK mark inside the white badge with clean inner margin
  const iconMaxH = badgeSize * 0.72;
  const scale = iconMaxH / 106;
  const iconW = 90 * scale;
  const iconH = 106 * scale;
  const iconX = Number(((size - iconW) / 2).toFixed(3));
  const iconY = Number(((size - iconH) / 2).toFixed(3));

  const badgeMarkup = `
  <g aria-label="Instructify Kenya Emblem">
    <rect x="${badgeXY}" y="${badgeXY}" width="${badgeSize}" height="${badgeSize}" rx="${badgeRadius}" ry="${badgeRadius}" fill="#FFFFFF" stroke="#DCEAFF" stroke-width="${strokeW}"/>
    <g transform="translate(${iconX}, ${iconY}) scale(${scale.toFixed(5)})">
      <circle cx="21" cy="15" r="12" fill="#064FC1"/>
      <rect x="9" y="34" width="24" height="64" rx="1.5" fill="#064FC1"/>
      <polygon points="49,14 74,14 43,60 33,48" fill="#12B84E"/>
      <polygon points="33,43 55,68 33,83" fill="#FFD21A"/>
      <polygon points="41,74 54,63 74,98 56,98" fill="#F20D20"/>
    </g>
  </g>
</svg>`;

  // Ensure crisp explicit dimensions on root SVG tag
  let svg = rawSvg.replace('<svg ', '<svg width="600" height="600" ');
  svg = svg.replace('</svg>', badgeMarkup);
  return svg;
}

async function renderSvgToPngViaChrome(svgMarkup, pngOutPath, pxSize = 600) {
  const tmpDir = path.join(require('os').tmpdir(), 'ik-qr-chrome-' + Date.now());
  fs.mkdirSync(tmpDir, { recursive: true });
  const proc = spawn(CHROME, [
    '--headless=new', '--disable-gpu', '--no-sandbox', '--disable-dev-shm-usage',
    '--remote-debugging-port=0', `--user-data-dir=${tmpDir}`, 'about:blank'
  ], { stdio: ['ignore', 'pipe', 'pipe'] });

  try {
    const wsUrl = await new Promise((resolve, reject) => {
      let stderr = '';
      const t = setTimeout(() => reject(new Error('Chrome startup timeout')), 15000);
      proc.stderr.on('data', (c) => {
        stderr += c.toString();
        const m = stderr.match(/DevTools listening on (ws:\/\/[^\s]+)/);
        if (m) { clearTimeout(t); resolve(m[1]); }
      });
    });

    const httpBase = wsUrl.replace('ws://', 'http://').split('/devtools/')[0];
    const targets = await (await fetch(httpBase + '/json/list')).json();
    const target = targets.find((t) => t.type === 'page') || targets[0];
    const ws = new WebSocket(target.webSocketDebuggerUrl);
    await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });

    let id = 0;
    const pending = new Map();
    ws.onmessage = (e) => {
      const msg = JSON.parse(e.data);
      if (msg.id && pending.has(msg.id)) {
        const { resolve, reject } = pending.get(msg.id);
        pending.delete(msg.id);
        msg.error ? reject(new Error(msg.error.message)) : resolve(msg.result);
      }
    };
    const send = (method, params = {}) => new Promise((resolve, reject) => {
      const i = ++id; pending.set(i, { resolve, reject });
      ws.send(JSON.stringify({ id: i, method, params }));
    });

    await send('Page.enable');
    await send('Emulation.setDeviceMetricsOverride', { width: pxSize, height: pxSize, deviceScaleFactor: 1, mobile: false });
    await send('Page.setDocumentContent', {
      frameId: target.id,
      html: `<!DOCTYPE html><html><head><style>*{margin:0;padding:0;box-sizing:border-box}html,body{width:${pxSize}px;height:${pxSize}px;overflow:hidden;background:#FFFFFF}svg{width:${pxSize}px;height:${pxSize}px;display:block}</style></head><body>${svgMarkup}</body></html>`
    });
    await new Promise((r) => setTimeout(r, 300));
    const shot = await send('Page.captureScreenshot', {
      format: 'png',
      clip: { x: 0, y: 0, width: pxSize, height: pxSize, scale: 1 }
    });
    fs.writeFileSync(pngOutPath, Buffer.from(shot.data, 'base64'));
    ws.close();
  } finally {
    proc.kill();
    try { fs.rmSync(tmpDir, { recursive: true, force: true }); } catch (_) {}
  }
}

async function main() {
  const argUrl = (process.argv[2] || '').trim();
  let targetUrl = 'https://instructify.co.ke/whatsapp';

  if (argUrl) {
    if (!/^https:\/\/(whatsapp\.com\/channel\/|instructify\.co\.ke\/)/i.test(argUrl)) {
      console.error('Error: Please pass a valid https://whatsapp.com/channel/... or https://instructify.co.ke/... URL.');
      process.exit(1);
    }
    targetUrl = argUrl;

    if (/^https:\/\/whatsapp\.com\/channel\//i.test(argUrl) && fs.existsSync(CONFIG_PATH)) {
      const cfg = fs.readFileSync(CONFIG_PATH, 'utf8');
      const updated = cfg.replace(
        /channelUrl:\s*'[^']*'/,
        `channelUrl: '${argUrl.replace(/'/g, '')}'`
      );
      fs.writeFileSync(CONFIG_PATH, updated, 'utf8');
      console.log('Updated js/whatsapp-channel-config.js with live Channel URL:', argUrl);
    }
  } else if (fs.existsSync(CONFIG_PATH)) {
    const cfg = fs.readFileSync(CONFIG_PATH, 'utf8');
    const match = cfg.match(/channelUrl:\s*'([^']+)'/);
    if (match && match[1]) {
      targetUrl = match[1];
    }
  }

  const rawSvg = await QRCode.toString(targetUrl, {
    type: 'svg',
    errorCorrectionLevel: 'H',
    margin: 2,
    color: {
      dark: '#123F91',
      light: '#FFFFFF'
    }
  });

  const brandedSvg = embedIkBadgeInSvg(rawSvg);
  fs.writeFileSync(SVG_OUT, brandedSvg, 'utf8');

  if (fs.existsSync(CHROME)) {
    await renderSvgToPngViaChrome(brandedSvg, PNG_OUT, 600);
  } else {
    await QRCode.toFile(PNG_OUT, targetUrl, {
      errorCorrectionLevel: 'H',
      margin: 2,
      width: 600,
      color: { dark: '#123F91', light: '#FFFFFF' }
    });
  }

  console.log('Generated branded iK WhatsApp Channel QR codes for:', targetUrl);
  console.log('  - SVG:', SVG_OUT);
  console.log('  - PNG:', PNG_OUT);
}

main().catch((err) => {
  console.error('QR generation failed:', err);
  process.exit(1);
});

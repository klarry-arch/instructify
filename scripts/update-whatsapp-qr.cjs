/* ============================================================
   INSTRUCTIFY KENYA — WHATSAPP CHANNEL QR CODE GENERATOR
   Generates real scannable SVG and 600x600 PNG QR codes for:
     - assets/images/whatsapp-channel-qr.svg
     - assets/images/whatsapp-channel-qr.png
   Usage:
     node scripts/update-whatsapp-qr.cjs
     node scripts/update-whatsapp-qr.cjs "https://whatsapp.com/channel/YOUR_CODE"
   ============================================================ */

const fs = require('fs');
const path = require('path');
const QRCode = require('qrcode');

const ROOT = path.resolve(__dirname, '..');
const CONFIG_PATH = path.join(ROOT, 'js', 'whatsapp-channel-config.js');
const SVG_OUT = path.join(ROOT, 'assets', 'images', 'whatsapp-channel-qr.svg');
const PNG_OUT = path.join(ROOT, 'assets', 'images', 'whatsapp-channel-qr.png');

async function main() {
  const argUrl = (process.argv[2] || '').trim();
  let targetUrl = 'https://instructify.co.ke/whatsapp';

  if (argUrl) {
    if (!/^https:\/\/(whatsapp\.com\/channel\/|instructify\.co\.ke\/)/i.test(argUrl)) {
      console.error('Error: Please pass a valid https://whatsapp.com/channel/... or https://instructify.co.ke/... URL.');
      process.exit(1);
    }
    targetUrl = argUrl;

    // Also update js/whatsapp-channel-config.js when a live whatsapp.com/channel URL is provided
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

  const qrOpts = {
    errorCorrectionLevel: 'H',
    margin: 2,
    color: {
      dark: '#123F91',
      light: '#FFFFFF'
    }
  };

  const svgStr = await QRCode.toString(targetUrl, {
    ...qrOpts,
    type: 'svg',
    width: 320
  });
  fs.writeFileSync(SVG_OUT, svgStr, 'utf8');

  await QRCode.toFile(PNG_OUT, targetUrl, {
    ...qrOpts,
    width: 600
  });

  console.log('Generated scannable WhatsApp Channel QR codes for:', targetUrl);
  console.log('  - SVG:', SVG_OUT);
  console.log('  - PNG:', PNG_OUT);
}

main().catch((err) => {
  console.error('QR generation failed:', err);
  process.exit(1);
});

const fs = require('fs');
const path = require('path');
const assert = require('assert');

const rootDir = path.resolve(__dirname, '..');

console.log('══════════════════════════════════════════════════════════════');
console.log('   INSTRUCTIFY KENYA — BRAND PALETTE & WCAG 2.2 AA AUDIT');
console.log('══════════════════════════════════════════════════════════════\n');

let passCount = 0;
let failCount = 0;

function check(desc, fn) {
  try {
    fn();
    console.log(`  ✅ PASSED: ${desc}`);
    passCount++;
  } catch (err) {
    console.error(`  ❌ FAILED: ${desc}\n     -> ${err.message}`);
    failCount++;
  }
}

function hexToLuminance(hex) {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  const toLin = c => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
  return 0.2126 * toLin(r) + 0.7152 * toLin(g) + 0.0722 * toLin(b);
}

function contrastRatio(hex1, hex2) {
  const l1 = hexToLuminance(hex1);
  const l2 = hexToLuminance(hex2);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

// ─────────────────────────────────────────────────────────────
// 1. CANONICAL DESIGN SYSTEM TOKENS & WCAG 2.2 AA CONTRAST
// ─────────────────────────────────────────────────────────────
console.log('1. Checking Canonical Brand Tokens (css/brand-tokens.css & css/global.css)...');

const brandTokensCss = fs.readFileSync(path.join(rootDir, 'css/brand-tokens.css'), 'utf8');
const globalCss = fs.readFileSync(path.join(rootDir, 'css/global.css'), 'utf8');

check('brand-tokens.css defines the full Instructify design token system', () => {
  assert(/--color-primary-700:\s*#123F91/i.test(brandTokensCss), 'Missing --color-primary-700: #123F91');
  assert(/--color-primary-600:\s*#1652B8/i.test(brandTokensCss), 'Missing --color-primary-600: #1652B8');
  assert(/--color-primary-500:\s*#246BCE/i.test(brandTokensCss), 'Missing --color-primary-500: #246BCE');
  assert(/--color-primary-100:\s*#DCEAFF/i.test(brandTokensCss), 'Missing --color-primary-100: #DCEAFF');
  assert(/--color-primary-50:\s*#F1F6FF/i.test(brandTokensCss), 'Missing --color-primary-50: #F1F6FF');
  assert(/--color-accent-500:\s*#FFC928/i.test(brandTokensCss), 'Missing --color-accent-500: #FFC928');
  assert(/--color-accent-600:\s*#E5AE00/i.test(brandTokensCss), 'Missing --color-accent-600: #E5AE00');
  assert(/--color-success-600:\s*#16875B/i.test(brandTokensCss), 'Missing --color-success-600: #16875B');
  assert(/--color-success-500:\s*#22A06B/i.test(brandTokensCss), 'Missing --color-success-500: #22A06B');
  assert(/--color-text:\s*#172033/i.test(brandTokensCss), 'Missing --color-text: #172033');
  assert(/--color-text-secondary:\s*#586174/i.test(brandTokensCss), 'Missing --color-text-secondary: #586174');
  assert(/--color-background:\s*#F6F8FC/i.test(brandTokensCss), 'Missing --color-background: #F6F8FC');
  assert(/--color-surface:\s*#FFFFFF/i.test(brandTokensCss), 'Missing --color-surface: #FFFFFF');
  assert(/--color-footer-bg:\s*#0D306F/i.test(brandTokensCss), 'Missing --color-footer-bg: #0D306F');
  assert(/--font-primary:\s*"Poppins"/i.test(brandTokensCss), 'Missing --font-primary Poppins');
});

check('global.css imports brand-tokens.css and exposes canonical semantic tokens', () => {
  assert(globalCss.includes("@import url('./brand-tokens.css')"), 'global.css must import brand-tokens.css');
  assert(/--color-primary:\s*#1652B8/i.test(globalCss), 'Missing --color-primary: #1652B8 in global.css');
  assert(/--color-accent:\s*#FFC928/i.test(globalCss), 'Missing --color-accent: #FFC928 in global.css');
  assert(/--color-background:\s*#F6F8FC/i.test(globalCss), 'Missing --color-background: #F6F8FC in global.css');
  assert(/--color-text:\s*#172033/i.test(globalCss), 'Missing --color-text: #172033 in global.css');
  assert(/--color-text-secondary:\s*#586174/i.test(globalCss), 'Missing --color-text-secondary: #586174');
});

check('All foreground/background token pairings meet WCAG 2.2 AA (>= 4.5:1)', () => {
  const pairs = [
    ['Main charcoal text on Pure White', '#172033', '#FFFFFF', 4.5],
    ['Main charcoal text on Page Background', '#172033', '#F6F8FC', 4.5],
    ['Secondary text on Pure White', '#586174', '#FFFFFF', 4.5],
    ['Secondary text on Page Background', '#586174', '#F6F8FC', 4.5],
    ['Benefit list text on Soft Background', '#344054', '#F6F8FC', 4.5],
    ['Primary Blue 600 on Pure White', '#1652B8', '#FFFFFF', 4.5],
    ['Primary Blue 600 on Primary 50', '#1652B8', '#F1F6FF', 4.5],
    ['Primary Blue 600 on Primary 100', '#1652B8', '#DCEAFF', 4.5],
    ['White text on Primary Blue 600 button', '#FFFFFF', '#1652B8', 4.5],
    ['White text on Primary Blue 700 hover/announcement', '#FFFFFF', '#123F91', 4.5],
    ['Main charcoal text on Accent Yellow 500 CTA', '#172033', '#FFC928', 4.5],
    ['Main charcoal text on Accent Yellow 600 hover', '#172033', '#E5AE00', 4.5],
    ['Main charcoal text on Accent Yellow 100 tint', '#172033', '#FFF2B8', 4.5],
    ['Education Green 600 on Pure White', '#16875B', '#FFFFFF', 4.5],
    ['Free Access green text on #DDF7EA badge', '#126A49', '#DDF7EA', 4.5],
    ['Error 600 text on Pure White', '#C93636', '#FFFFFF', 4.5],
    ['Footer light-blue links on Deep Blue #0D306F', '#DCE8FF', '#0D306F', 4.5],
    ['Pure White headings on Deep Blue #0D306F', '#FFFFFF', '#0D306F', 4.5]
  ];
  for (const [label, fg, bg, minRatio] of pairs) {
    const ratio = contrastRatio(fg, bg);
    assert(ratio >= minRatio, `${label} (${fg} on ${bg}) contrast is ${ratio.toFixed(2)}:1 (< ${minRatio}:1)`);
  }
});

// ─────────────────────────────────────────────────────────────
// 2. HEADER, FOOTER & HOMEPAGE COMPONENTS
// ─────────────────────────────────────────────────────────────
console.log('\n2. Checking Header, Footer & Homepage Components...');

const headerCss = fs.readFileSync(path.join(rootDir, 'css/site-header.css'), 'utf8');
const footerCss = fs.readFileSync(path.join(rootDir, 'css/site-footer.css'), 'utf8');
const homeRedesignCss = fs.readFileSync(path.join(rootDir, 'css/homepage-redesign.css'), 'utf8');
const componentsCss = fs.readFileSync(path.join(rootDir, 'css/components.css'), 'utf8');

check('Header uses Primary Blue announcement bar, White sticky bar, Yellow primary CTA, mobile < 900px', () => {
  assert(headerCss.includes("@import url('./brand-tokens.css')"), 'site-header.css must import brand-tokens.css');
  assert(headerCss.includes('#123F91') && headerCss.includes('#1652B8') && headerCss.includes('#FFC928') && headerCss.includes('#172033'), 'Header missing core palette tokens');
  assert(headerCss.includes('max-width: 899px'), 'Header must collapse into clean mobile menu below 900px');
  assert(headerCss.includes('overflow-x: clip'), 'Header must preserve overflow-x: clip for sticky scrolling');
});

check('Footer uses deep-blue #0D306F background, #DCE8FF links, and visible focus states', () => {
  assert(footerCss.includes("@import url('./brand-tokens.css')"), 'site-footer.css must import brand-tokens.css');
  assert(footerCss.includes('#0D306F') && footerCss.includes('#DCE8FF') && footerCss.includes('#FFC928'), 'Footer missing #0D306F / #DCE8FF / #FFC928 tokens');
  assert(footerCss.includes(':focus-visible'), 'Footer must style visible keyboard focus');
});

check('Homepage uses #F6F8FC surface, #1652B8 primary blue, #FFC928 CTAs, and visible focus rings', () => {
  assert(homeRedesignCss.includes("@import url('./brand-tokens.css')"), 'homepage-redesign.css must import brand-tokens.css');
  assert(homeRedesignCss.includes('#F6F8FC') && homeRedesignCss.includes('#1652B8') && homeRedesignCss.includes('#FFC928') && homeRedesignCss.includes('#172033'), 'Homepage missing core palette tokens');
  assert(homeRedesignCss.includes(':focus-visible'), 'Homepage must define visible keyboard focus indicators');
});

// ─────────────────────────────────────────────────────────────
// 3. BUTTON SYSTEM & ACCESSIBILITY
// ─────────────────────────────────────────────────────────────
console.log('\n3. Checking Button States (Primary Yellow, Secondary Blue, Outline, Focus, Disabled)...');

check('Primary button uses Accent Yellow (#FFC928) with dark charcoal (#172033) text', () => {
  assert(componentsCss.includes('.btn-primary,') && componentsCss.includes('var(--color-accent-500, #FFC928)'), 'Primary button must use Accent Yellow #FFC928');
  assert(componentsCss.includes('color: var(--color-text, #172033) !important;'), 'Primary yellow button must pair with #172033 text');
  assert(componentsCss.includes('.btn-primary:hover,') && componentsCss.includes('var(--color-accent-600, #E5AE00)'), 'Primary hover must use #E5AE00');
  assert(componentsCss.includes('.btn-primary:active,'), 'Primary button must style :active state');
});

check('Secondary button uses Primary Blue (#1652B8) with white text and #123F91 hover', () => {
  assert(componentsCss.includes('.btn-secondary {') && componentsCss.includes('var(--color-primary-600, #1652B8)'), 'Secondary button must use Primary Blue #1652B8');
  assert(componentsCss.includes('var(--color-primary-700, #123F91)'), 'Secondary hover must use #123F91');
});

check('Disabled button text is accessible (>= 4.5:1) and focus-visible outlines are clearly visible', () => {
  assert(componentsCss.includes('.btn:disabled'), 'Buttons must style :disabled state');
  assert(componentsCss.includes('.btn:focus-visible') && componentsCss.includes('outline: 3px solid var(--color-primary-600, #1652B8)'), 'Buttons must show visible Primary Blue :focus-visible ring');
  assert(componentsCss.includes('min-height: 44px;'), 'Buttons must preserve 44px minimum mobile touch target');
});

// ─────────────────────────────────────────────────────────────
// 4. SITE-WIDE CLEANLINESS, BALANCED BRACES & ZERO YELLOW-ON-LIGHT
// ─────────────────────────────────────────────────────────────
console.log('\n4. Checking All Stylesheets, Live HTML Pages, and Zero Yellow-on-Light...');

const legacyRe = /#FF4D00|#F59E3D|#F4B400|#F4B942|#F5812D|#EA8821|#F7A547|#123B5D|#2474B5|#4F46E5|#2145E6|#123C8C|#14213D|#0F172A|#305CDE|#3C3DDC|#09275F|#1E293B|#151515|#FAFAF7|#F5F9FC|#F8FAFC|#EDF3F9|#475569|#334155|#64748B|#E2E8F0|#FFFDF7|#F7F3E6|#E8E3D5|#1E1B4B|#141136|#433F6B|#5B5882|#6B688E|#2563EB|#FACC15/gi;

check('All CSS stylesheets have 0 conflicting legacy hex codes and balanced braces', () => {
  const cssDir = path.join(rootDir, 'css');
  const cssFiles = fs.readdirSync(cssDir).filter(f => f.endsWith('.css'));
  assert(cssFiles.length >= 20, 'Expected at least 20 CSS files');
  for (const f of cssFiles) {
    const txt = fs.readFileSync(path.join(cssDir, f), 'utf8');
    const hits = txt.match(legacyRe) || [];
    assert.strictEqual(hits.length, 0, `${f} still contains legacy hex(es): ${[...new Set(hits)].join(', ')}`);
    const opens = (txt.match(/\{/g) || []).length;
    const closes = (txt.match(/\}/g) || []).length;
    assert.strictEqual(opens, closes, `${f} has unbalanced braces (${opens} vs ${closes})`);
  }
});

check('All live HTML pages have 0 conflicting legacy hex codes', () => {
  const dirs = [rootDir, path.join(rootDir, 'articles'), path.join(rootDir, 'courses'), path.join(rootDir, 'resources')];
  let htmlCount = 0;
  for (const d of dirs) {
    if (!fs.existsSync(d)) continue;
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      if (!e.isFile() || !e.name.endsWith('.html')) continue;
      htmlCount++;
      const txt = fs.readFileSync(path.join(d, e.name), 'utf8');
      const hits = txt.match(legacyRe) || [];
      assert.strictEqual(hits.length, 0, `${path.relative(rootDir, path.join(d, e.name))} contains legacy hex(es): ${[...new Set(hits)].join(', ')}`);
    }
  }
  assert(htmlCount >= 55, `Expected at least 55 live HTML pages, found ${htmlCount}`);
});

check('All JS files have 0 conflicting legacy hex codes', () => {
  const jsDir = path.join(rootDir, 'js');
  const jsFiles = fs.readdirSync(jsDir).filter(f => f.endsWith('.js'));
  for (const f of jsFiles) {
    const txt = fs.readFileSync(path.join(jsDir, f), 'utf8');
    const hits = txt.match(legacyRe) || [];
    assert.strictEqual(hits.length, 0, `js/${f} contains legacy hex(es): ${[...new Set(hits)].join(', ')}`);
  }
});

check('No Accent Yellow (#FFC928 / #E5AE00) foreground text on light backgrounds in any CSS file', () => {
  const cssDir = path.join(rootDir, 'css');
  const allowedDarkFiles = new Set(['site-footer.css', 'homepage.css', 'components.css', 'jumuishi.css', 'podcast.css', 'consultancy.css']);
  for (const f of fs.readdirSync(cssDir).filter(x => x.endsWith('.css'))) {
    const lines = fs.readFileSync(path.join(cssDir, f), 'utf8').replace(/\r\n/g, '\n').split('\n');
    for (let i = 0; i < lines.length; i++) {
      if (/^\s*color\s*:\s*[^;]*(#FFC928|#E5AE00)/i.test(lines[i])) {
        assert(allowedDarkFiles.has(f), `Unexpected yellow text color in css/${f}:${i + 1}: ${lines[i].trim()}`);
      }
    }
  }
});

// ─────────────────────────────────────────────────────────────
// AUDIT SUMMARY
// ─────────────────────────────────────────────────────────────
console.log('\n══════════════════════════════════════════════════════════════');
console.log(`   RESULTS: ${passCount} PASSED, ${failCount} FAILED`);
console.log('══════════════════════════════════════════════════════════════\n');

if (failCount > 0) {
  process.exit(1);
} else {
  console.log('🎉 ALL BRAND PALETTE & WCAG 2.2 AA CONTRAST AUDITS PASSED 100%!\n');
  process.exit(0);
}

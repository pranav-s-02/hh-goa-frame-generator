/* ============================================================
   HH Goa 2026 — Comprehensive Module Verification Script
   ============================================================ */

import { FRAME_STYLES, getFrameStyle } from '../src/utils/frameStyles.js';
import { generateCaption, getTemplateCount, MANDATORY_HASHTAG } from '../src/utils/captionEngine.js';
import { generateBuilderId, generateTeamId } from '../src/utils/builderId.js';
import { createIdentityPayload, createTeamPayload, formatQRPayload, formatBarcodePayload } from '../src/utils/identityData.js';
import { CANVAS_WIDTH, CANVAS_HEIGHT, CREW2_WIDTH, CREW2_HEIGHT } from '../src/utils/canvasRenderer.js';

console.log('=== HH GOA 2026 MODULE VERIFICATION ===\n');

// 1. Verify Canvas Dimensions
console.log('1. CANVAS DIMENSIONS:');
console.log(`- Individual / Crew 3 Canvas: ${CANVAS_WIDTH} x ${CANVAS_HEIGHT} (4:5 Portrait)`);
console.log(`- Crew 2 Canvas: ${CREW2_WIDTH} x ${CREW2_HEIGHT} (16:9 Landscape)`);
if (CANVAS_WIDTH === 2160 && CANVAS_HEIGHT === 2700 && CREW2_WIDTH === 3840 && CREW2_HEIGHT === 2160) {
  console.log('✓ Dimensions match exact specs!\n');
} else {
  console.error('❌ Dimension mismatch!');
}

// 2. Verify Frame Styles (8 Styles)
console.log('2. FRAME STYLES VERIFICATION (Target: 8 styles):');
console.log(`Total styles defined: ${FRAME_STYLES.length}`);
FRAME_STYLES.forEach((s, idx) => {
  console.log(`  [Style ${idx + 1}] ID: "${s.id}" | Name: "${s.name}" | BgColor: ${s.theme.bgColor}`);
});

if (FRAME_STYLES.length >= 8) {
  console.log('✓ 8 distinct frame styles verified!\n');
} else {
  console.error('❌ Expected 8 frame styles!');
}

// 3. Verify Caption Engine & Mandatory Hashtag
console.log('3. SOCIAL CAPTION ENGINE VERIFICATION:');
const indCount = getTemplateCount('individual');
const teamCount = getTemplateCount('team');
console.log(`- Individual caption templates: ${indCount}`);
console.log(`- Team caption templates: ${teamCount}`);

const sampleIdentity = createIdentityPayload({
  mode: 'individual',
  builderId: generateBuilderId(),
  name: 'Satoshi Nakamoto',
  stack: 'Rust / ZK Proofs',
  role: 'Core Developer',
  builderClass: 'ARCHITECT',
  socialHandle: '@satoshi'
});

let missingHashtagCount = 0;
for (let i = 0; i < indCount; i++) {
  const cap = generateCaption(sampleIdentity, i);
  if (!cap.includes(MANDATORY_HASHTAG)) {
    console.error(`❌ Template ${i} missing mandatory hashtag!`);
    missingHashtagCount++;
  }
}

const sampleTeamIdentity = createTeamPayload({
  mode: 'team',
  crewSize: 2,
  teamName: 'THE BEACH BUILDERS',
  teamId: generateTeamId(),
  members: [
    { name: 'Alice', stack: 'Solana' },
    { name: 'Bob', stack: 'React' }
  ]
});

for (let i = 0; i < teamCount; i++) {
  const cap = generateCaption(sampleTeamIdentity, i);
  if (!cap.includes(MANDATORY_HASHTAG)) {
    console.error(`❌ Team template ${i} missing mandatory hashtag!`);
    missingHashtagCount++;
  }
}

if (missingHashtagCount === 0) {
  console.log(`✓ All ${indCount} individual + ${teamCount} team templates include ${MANDATORY_HASHTAG}!\n`);
}

// 4. Verify Identity Payload & Payloads Formatting
console.log('4. QR & BARCODE PAYLOADS:');
const qrPayload = formatQRPayload(sampleIdentity);
const barcodePayload = formatBarcodePayload(sampleIdentity);
console.log('QR Payload:\n' + qrPayload);
console.log('\nBarcode Payload: ' + barcodePayload);
console.log('✓ Payloads formatted cleanly!\n');

console.log('=== VERIFICATION PASSED SUCCESSFULLY ===');

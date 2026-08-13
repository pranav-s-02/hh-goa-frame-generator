import { chromium } from 'playwright';
// Or using standard fetch to trigger canvas renderer and capture export poster
import { renderCardCanvas } from './src/utils/canvasRenderer.js';
import fs from 'fs';

console.log("Testing complete build...");

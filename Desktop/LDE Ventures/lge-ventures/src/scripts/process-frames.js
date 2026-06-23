/**
 * Frame Preprocessing Script
 * 
 * Reads all PNG frames from the input folder (FRVD),
 * renumbers them sequentially 1–125,
 * resizes to 1280px wide (maintaining aspect ratio),
 * converts to WebP (quality 80),
 * and saves to public/frames/.
 * 
 * Usage: node src/scripts/process-frames.js
 */

const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const INPUT_DIR = path.resolve(__dirname, "../../../FRVD");
const OUTPUT_DIR = path.resolve(__dirname, "../../public/frames");
const TARGET_WIDTH = 1280;
const WEBP_QUALITY = 80;

async function processFrames() {
  if (!fs.existsSync(INPUT_DIR)) {
    console.error(`Input directory not found: ${INPUT_DIR}`);
    console.error("Make sure the FRVD folder is at the project root level.");
    process.exit(1);
  }

  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }

  const files = fs
    .readdirSync(INPUT_DIR)
    .filter((f) => /\.(png|jpg|jpeg)$/i.test(f))
    .sort((a, b) => {
      const numA = parseInt(a.replace(/\D/g, ""), 10);
      const numB = parseInt(b.replace(/\D/g, ""), 10);
      return numA - numB;
    });

  if (files.length === 0) {
    console.error("No image files found in input directory.");
    process.exit(1);
  }

  console.log(`Found ${files.length} frames to process.`);
  console.log(`Input:  ${INPUT_DIR}`);
  console.log(`Output: ${OUTPUT_DIR}`);
  console.log(`Target: ${TARGET_WIDTH}px wide, WebP quality ${WEBP_QUALITY}`);
  console.log("---");

  let processed = 0;

  for (let i = 0; i < files.length; i++) {
    const inputPath = path.join(INPUT_DIR, files[i]);
    const outputIndex = i + 1;
    const outputPath = path.join(OUTPUT_DIR, `${outputIndex}.webp`);

    try {
      await sharp(inputPath)
        .resize({ width: TARGET_WIDTH, withoutEnlargement: true })
        .webp({ quality: WEBP_QUALITY })
        .toFile(outputPath);

      processed++;
      const pct = Math.round((processed / files.length) * 100);
      process.stdout.write(`\rProcessing: ${processed}/${files.length} (${pct}%)`);
    } catch (err) {
      console.error(`\nFailed to process ${files[i]}: ${err.message}`);
    }
  }

  console.log(`\n---\nDone. ${processed} frames saved to ${OUTPUT_DIR}`);
}

processFrames();

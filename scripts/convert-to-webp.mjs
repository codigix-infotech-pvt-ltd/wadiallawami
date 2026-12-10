import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");
const publicDir = path.join(rootDir, "public");

async function convertAllImagesToWebP() {
  console.log("🌿 Starting WebP image conversion for Wadi Al Lawami...");

  let sharp;
  try {
    const sharpModule = await import("sharp");
    sharp = sharpModule.default || sharpModule;
  } catch (err) {
    console.log("Installing/requiring sharp or using sharp via npx...");
    console.error("Please run: npm install -D sharp (or npx sharp-cli)");
    return;
  }

  const supportedExtensions = [".jpg", ".jpeg", ".png", ".JPG", ".JPEG", ".PNG"];
  let convertedCount = 0;
  let totalSavedBytes = 0;

  async function processDirectory(dirPath) {
    const entries = fs.readdirSync(dirPath, { withFileTypes: true });

    for (const entry of entries) {
      const fullPath = path.join(dirPath, entry.name);

      if (entry.isDirectory()) {
        await processDirectory(fullPath);
      } else if (entry.isFile()) {
        const ext = path.extname(entry.name);
        if (supportedExtensions.includes(ext) && !entry.name.endsWith(".webp")) {
          const baseName = entry.name.slice(0, -ext.length);
          const webpPath = path.join(dirPath, `${baseName}.webp`);

          try {
            const originalStats = fs.statSync(fullPath);
            
            await sharp(fullPath)
              .rotate() // auto-orient based on EXIF
              .webp({ quality: 82, effort: 4 })
              .toFile(webpPath);

            const webpStats = fs.statSync(webpPath);
            const savedBytes = originalStats.size - webpStats.size;
            totalSavedBytes += savedBytes > 0 ? savedBytes : 0;
            convertedCount++;

            console.log(
              `✔ Converted: ${path.relative(publicDir, fullPath)} -> ${path.relative(
                publicDir,
                webpPath
              )} (${(originalStats.size / 1024).toFixed(1)} KB -> ${(
                webpStats.size / 1024
              ).toFixed(1)} KB)`
            );
          } catch (e) {
            console.error(`❌ Failed to convert ${entry.name}:`, e.message);
          }
        }
      }
    }
  }

  await processDirectory(publicDir);

  console.log("\n==========================================");
  console.log(`🎉 Total images converted to WebP: ${convertedCount}`);
  console.log(
    `💾 Total storage saved: ${(totalSavedBytes / (1024 * 1024)).toFixed(2)} MB`
  );
  console.log("==========================================\n");
}

convertAllImagesToWebP().catch(console.error);

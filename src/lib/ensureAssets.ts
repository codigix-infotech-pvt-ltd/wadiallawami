import fs from "fs";
import path from "path";
import sharp from "sharp";

export function syncAndCleanupAssets() {
  try {
    const publicDir = path.join(process.cwd(), "public");
    if (!fs.existsSync(publicDir)) return;

    const legacyExtensions = [".jpg", ".jpeg", ".png", ".JPG", ".JPEG", ".PNG"];

    function cleanDirectory(dirPath: string) {
      const entries = fs.readdirSync(dirPath, { withFileTypes: true });

      for (const entry of entries) {
        const fullPath = path.join(dirPath, entry.name);

        if (entry.isDirectory()) {
          cleanDirectory(fullPath);
        } else if (entry.isFile()) {
          // Clean up any old .tmp.webp files
          if (entry.name.endsWith(".tmp.webp")) {
            let targetName = entry.name.replace(/\.tmp\.webp$/i, "");
            if (!targetName.endsWith(".webp")) {
              targetName += ".webp";
            }
            targetName = targetName.replace(/\.(jpg|jpeg|png)\.webp$/i, ".webp");
            
            const targetPath = path.join(dirPath, targetName);
            try {
              if (!fs.existsSync(targetPath) || fs.statSync(targetPath).size === 0) {
                fs.copyFileSync(fullPath, targetPath);
              }
              fs.unlinkSync(fullPath);
            } catch (e) {
              // ignore
            }
            continue;
          }

          // Normalize double extensions like .jpg.webp -> .webp
          if (entry.name.endsWith(".jpg.webp") || entry.name.endsWith(".jpeg.webp") || entry.name.endsWith(".png.webp")) {
            const cleanName = entry.name.replace(/\.(jpg|jpeg|png)\.webp$/i, ".webp");
            const cleanPath = path.join(dirPath, cleanName);
            try {
              if (!fs.existsSync(cleanPath) || fs.statSync(cleanPath).size === 0) {
                fs.copyFileSync(fullPath, cleanPath);
              }
              fs.unlinkSync(fullPath);
            } catch (e) {
              // ignore
            }
            continue;
          }

          // Kebab-case aliases for files with spaces
          if (entry.name.includes(" ") && entry.name.endsWith(".webp")) {
            const safeName = entry.name.replace(/\s+/g, "-").toLowerCase();
            const safePath = path.join(dirPath, safeName);
            try {
              if (!fs.existsSync(safePath) || fs.statSync(safePath).size === 0) {
                fs.copyFileSync(fullPath, safePath);
              }
            } catch (e) {
              // ignore
            }
          }

          const ext = path.extname(entry.name);
          if (legacyExtensions.includes(ext) && !entry.name.endsWith(".webp")) {
            const baseName = entry.name.slice(0, -ext.length);
            const webpName = `${baseName}.webp`;
            const webpPath = path.join(dirPath, webpName);

            if (fs.existsSync(webpPath) && fs.statSync(webpPath).size > 0) {
              try {
                fs.unlinkSync(fullPath);
              } catch (e) {
                // ignore
              }
            }
          }
        }
      }
    }

    cleanDirectory(publicDir);

    // Ensure category_soil.webp is populated if empty or missing
    const soilPath = path.join(publicDir, "images", "category_soil.webp");
    if (!fs.existsSync(soilPath) || fs.statSync(soilPath).size === 0) {
      const fallbackSoil = path.join(publicDir, "images", "about_heritage_nursery.webp");
      if (fs.existsSync(fallbackSoil)) {
        fs.copyFileSync(fallbackSoil, soilPath);
      }
    }
  } catch (error) {
    // Silently continue
  }
}

// In-memory buffer compression (zero temporary files on disk)
export async function runDeepAssetCompression() {
  try {
    const publicDir = path.join(process.cwd(), "public");
    if (!fs.existsSync(publicDir)) return;

    async function compressFile(filePath: string, maxWidth: number, maxHeight: number, quality: number) {
      try {
        const inputBuffer = fs.readFileSync(filePath);
        if (inputBuffer.length < 15 * 1024) return; // already ultra tiny

        const outputBuffer = await sharp(inputBuffer)
          .rotate()
          .resize({
            width: maxWidth,
            height: maxHeight,
            fit: "inside",
            withoutEnlargement: true,
          })
          .webp({
            quality,
            effort: 6,
          })
          .toBuffer();

        if (outputBuffer.length > 0 && outputBuffer.length < inputBuffer.length) {
          fs.writeFileSync(filePath, outputBuffer);
        }
      } catch {
        // ignore individual file error
      }
    }

    // 1. Compress indoor plants catalog (Target: 20KB - 45KB each)
    const indoorPlatsDir = path.join(publicDir, "images", "indoor-plats");
    if (fs.existsSync(indoorPlatsDir)) {
      const files = fs.readdirSync(indoorPlatsDir);
      for (const file of files) {
        if (file.endsWith(".webp")) {
          await compressFile(path.join(indoorPlatsDir, file), 680, 680, 68);
        }
      }
    }

    // 2. Compress hero & background images (Target: 45KB - 75KB each)
    const rootImagesDir = path.join(publicDir, "images");
    if (fs.existsSync(rootImagesDir)) {
      const files = fs.readdirSync(rootImagesDir);
      for (const file of files) {
        if (file.endsWith(".webp")) {
          await compressFile(path.join(rootImagesDir, file), 1280, 800, 70);
        }
      }
    }

    // 3. Compress supplier logos (Target: 2KB - 6KB each)
    const suppliersDir = path.join(publicDir, "suppliers");
    if (fs.existsSync(suppliersDir)) {
      const files = fs.readdirSync(suppliersDir);
      for (const file of files) {
        if (file.endsWith(".webp")) {
          await compressFile(path.join(suppliersDir, file), 240, 140, 72);
        }
      }
    }

    // 4. Compress logo
    const logoPath = path.join(publicDir, "logo.webp");
    if (fs.existsSync(logoPath)) {
      await compressFile(logoPath, 160, 160, 80);
    }
  } catch {
    // ignore
  }
}

// Run synchronization & deep compression
syncAndCleanupAssets();
runDeepAssetCompression();

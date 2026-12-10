import fs from "fs";
import path from "path";


export function ensureLogoSync() {
  try {
    const legacyPath = path.join(process.cwd(), "public", "logo.jpg");
    if (fs.existsSync(legacyPath)) {
      try {
        fs.unlinkSync(legacyPath);
      } catch (e) {
        // ignore
      }
    }
  } catch (error) {
    // ignore
  }
}

// Run immediately upon server module initialization
ensureLogoSync();

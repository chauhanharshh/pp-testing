const fs = require('fs');
const path = require('path');

const src = path.join(__dirname, '..', 'framerusercontent.com', 'images');
const dest = path.join(__dirname, '..', 'public', 'framer', 'images');

async function copy() {
  try {
    await fs.promises.mkdir(dest, { recursive: true });
    // Use fs.cp when available (Node 16.7+). Fallback to manual copy if needed.
    if (fs.promises.cp) {
      await fs.promises.cp(src, dest, { recursive: true, force: true });
    } else {
      // Simple recursive copy
      const entries = await fs.promises.readdir(src, { withFileTypes: true });
      for (const entry of entries) {
        const srcPath = path.join(src, entry.name);
        const destPath = path.join(dest, entry.name);
        if (entry.isDirectory()) {
          await fs.promises.mkdir(destPath, { recursive: true });
          // recursion
          // eslint-disable-next-line no-await-in-loop
          await copyDir(srcPath, destPath);
        } else {
          // eslint-disable-next-line no-await-in-loop
          await fs.promises.copyFile(srcPath, destPath);
        }
      }
    }
    console.log('Assets copied to', dest);
  } catch (err) {
    console.error('Failed to copy assets:', err.message);
    process.exitCode = 1;
  }
}

async function copyDir(from, to) {
  const entries = await fs.promises.readdir(from, { withFileTypes: true });
  await fs.promises.mkdir(to, { recursive: true });
  for (const entry of entries) {
    const srcPath = path.join(from, entry.name);
    const destPath = path.join(to, entry.name);
    if (entry.isDirectory()) {
      // eslint-disable-next-line no-await-in-loop
      await copyDir(srcPath, destPath);
    } else {
      // eslint-disable-next-line no-await-in-loop
      await fs.promises.copyFile(srcPath, destPath);
    }
  }
}

copy();

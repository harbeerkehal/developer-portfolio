import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';

const projectDirectories = [
  'public/images/projects/sharpsight',
  'public/images/projects/healthcareApp',
];

for (const directory of projectDirectories) {
  const files = await fs.readdir(directory);

  for (const file of files) {
    if (!file.toLowerCase().endsWith('.png')) {
      continue;
    }

    const inputPath = path.join(directory, file);
    const fileName = path.parse(file).name;

    const previewPath = path.join(
      directory,
      `${fileName}-preview.webp`
    );

    const fullPath = path.join(
      directory,
      `${fileName}.webp`
    );

    // Optimized homepage preview
    await sharp(inputPath)
      .resize({
        width: 360,
        withoutEnlargement: true,
      })
      .webp({ quality: 85 })
      .toFile(previewPath);

    // Full-resolution project screenshot
    await sharp(inputPath)
      .webp({ quality: 90 })
      .toFile(fullPath);

    const original = await fs.stat(inputPath);
    const preview = await fs.stat(previewPath);
    const full = await fs.stat(fullPath);

    console.log(`\n${file}`);
    console.log(`Original: ${(original.size / 1024).toFixed(1)} KB`);
    console.log(`Preview:  ${(preview.size / 1024).toFixed(1)} KB`);
    console.log(`Full:     ${(full.size / 1024).toFixed(1)} KB`);

    const savings = (1 - preview.size / original.size) * 100;

    console.log(`Preview savings: ${savings.toFixed(1)}%`);
  }
}

console.log('\nImage optimization complete.');

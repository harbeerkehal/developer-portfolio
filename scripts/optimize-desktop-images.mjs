import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';

const folders = ['relay', 'river-club-poker'];

for (const folder of folders) {
  const directory = path.join(
    'public',
    'images',
    'projects',
    folder
  );

  const files = await fs.readdir(directory);

  const images = files.filter((file) =>
    /\.(png|jpe?g|webp)$/i.test(file) &&
    !file.includes('-preview') &&
    !file.includes('-full')
  );

  for (const file of images) {
    const input = path.join(directory, file);
    const name = path.parse(file).name;

    // Case-study image
    await sharp(input)
      .resize({
        width: 1600,
        withoutEnlargement: true,
      })
      .webp({ quality: 85 })
      .toFile(
        path.join(directory, `${name}-full.webp`)
      );

    // Project card preview
    await sharp(input)
      .resize({
        width: 800,
        withoutEnlargement: true,
      })
      .webp({ quality: 80 })
      .toFile(
        path.join(directory, `${name}-preview.webp`)
      );

    console.log(`Optimized: ${folder}/${file}`);
  }
}

console.log('Desktop image optimization complete.');
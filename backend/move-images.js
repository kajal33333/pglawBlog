const fs = require('fs');
const path = require('path');

// Charon uploads folders ke paths
const sourceDirs = [
  path.join('C:/Users/DELL/Downloads/wp-data-bckup/backup_2026-10-07-1322_Satpura_National_Park_8782d25e8242-uploads'),
  path.join('C:/Users/DELL/Downloads/wp-data-bckup/backup_2026-10-07-1322_Satpura_National_Park_8782d25e8242-uploads2'),
  path.join('C:/Users/DELL/Downloads/wp-data-bckup/backup_2026-10-07-1322_Satpura_National_Park_8782d25e8242-uploads3'),
  path.join('C:/Users/DELL/Downloads/wp-data-bckup/backup_2026-10-07-1322_Satpura_National_Park_8782d25e8242-uploads4')
];

const targetDir = path.join(__dirname, '../frontend/public/uploads');

if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

function copyRecursive(src, dest) {
  if (!fs.existsSync(src)) return;
  const entries = fs.readdirSync(src, { withFileTypes: true });

  for (let entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);

    if (entry.isDirectory()) {
      if (!fs.existsSync(destPath)) {
        fs.mkdirSync(destPath, { recursive: true });
      }
      copyRecursive(srcPath, destPath);
    } else {
      // Sirf image files ya media files copy honge
      const ext = path.extname(entry.name).toLowerCase();
      if (['.jpg', '.jpeg', '.png', '.webp', '.svg', '.gif', '.pdf'].includes(ext)) {
        if (!fs.existsSync(destPath)) {
          fs.copyFileSync(srcPath, destPath);
        }
      }
    }
  }
}

sourceDirs.forEach(dir => {
  if (fs.existsSync(dir)) {
    console.log(`📁 Scanning and copying from: ${path.basename(dir)}`);
    copyRecursive(dir, targetDir);
  }
});

console.log('🎉 All correct WordPress media images transferred successfully!');
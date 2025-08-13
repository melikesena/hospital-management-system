const fs = require('fs');
const path = require('path');

function copyAndRenameJsToTs(srcDir, destDir) {
  fs.mkdirSync(destDir, { recursive: true });
  
  fs.readdirSync(srcDir, { withFileTypes: true }).forEach(file => {
    const srcPath = path.join(srcDir, file.name);
    const destPath = path.join(destDir, file.name.replace(/\.js$/, '.ts'));
    
    if (file.isDirectory()) {
      copyAndRenameJsToTs(srcPath, destPath);
    } else if (file.isFile() && file.name.endsWith('.js')) {
      fs.copyFileSync(srcPath, destPath);
    }
  });
}

const distPath = path.join(__dirname, 'dist');
const srcPath = path.join(__dirname, 'src');

if (!fs.existsSync(distPath)) {
  console.error('dist klasörü bulunamadı!');
  process.exit(1);
}

copyAndRenameJsToTs(distPath, srcPath);
console.log('dist klasöründen src içine .ts dosyaları kopyalandı.');

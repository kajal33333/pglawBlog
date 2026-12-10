const fs = require('fs');
const path = require('path');
const sequelize = require('./config/db');
const { QueryTypes } = require('sequelize');

const uploadsDir = path.join(
  __dirname,
  'public',
  'images',
  'uploads'
);

const reportPath = path.join(__dirname, 'local-image-report.csv');

function getFilesRecursively(dir) {
  let files = [];

  if (!fs.existsSync(dir)) {
    throw new Error(`Uploads folder nahi mili: ${dir}`);
  }

  for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, item.name);

    if (item.isDirectory()) {
      files = files.concat(getFilesRecursively(fullPath));
    } else if (item.isFile()) {
      files.push(fullPath);
    }
  }

  return files;
}

function csvEscape(value) {
  return `"${String(value ?? '').replace(/"/g, '""')}"`;
}

async function main() {
  await sequelize.authenticate();
  console.log('Database connection successful.');

  const files = getFilesRecursively(uploadsDir);
  const fileMap = new Map();

  for (const file of files) {
    const filename = path.basename(file).toLowerCase();

    if (!fileMap.has(filename)) {
      fileMap.set(filename, []);
    }

    fileMap.get(filename).push(file);
  }

  const posts = await sequelize.query(
    'SELECT id, title, featuredImage, content FROM posts',
    { type: QueryTypes.SELECT }
  );

  const rows = [];

  function checkImage(post, field, url) {
    if (!url || typeof url !== 'string') return;

    let filename;

    try {
      const cleanUrl = url.split(/[?#]/)[0];
      filename = path.basename(decodeURIComponent(cleanUrl));
    } catch {
      filename = path.basename(url.split(/[?#]/)[0]);
    }

    if (!filename || !/\.(jpe?g|png|webp|gif|avif|svg)$/i.test(filename)) {
      return;
    }

    // Already a local URL: no conversion needed.
    if (url.startsWith('/images/uploads/')) return;

    const matches = fileMap.get(filename.toLowerCase()) || [];

    const localPaths = matches.map(file =>
      '/' +
      path.relative(path.join(__dirname, 'public'), file)
        .split(path.sep)
        .join('/')
    );

    let status = 'MISSING';

    if (matches.length === 1) status = 'MATCHED';
    if (matches.length > 1) status = 'AMBIGUOUS';

    rows.push([
      post.id,
      post.title,
      field,
      url,
      matches.length,
      localPaths.join(' ; '),
      status
    ]);
  }

  for (const post of posts) {
    checkImage(post, 'featuredImage', post.featuredImage);

    if (typeof post.content === 'string') {
      const imageTags = post.content.match(/<img\b[^>]*>/gi) || [];

      for (const tag of imageTags) {
        const srcMatch = tag.match(/\bsrc\s*=\s*["']([^"']+)["']/i);

        if (srcMatch) {
          checkImage(post, 'content', srcMatch[1]);
        }
      }
    }
  }

  const headers = [
    'postId',
    'title',
    'field',
    'originalUrl',
    'matchCount',
    'localPaths',
    'status'
  ];

  const csv = [
    headers.map(csvEscape).join(','),
    ...rows.map(row => row.map(csvEscape).join(','))
  ].join('\r\n');

  fs.writeFileSync(reportPath, '\uFEFF' + csv, 'utf8');

  console.log('\nImage scan complete.');
  console.log(`Posts scanned: ${posts.length}`);
  console.log(`Local image files scanned: ${files.length}`);
  console.log(`Image URLs in report: ${rows.length}`);
  console.log(`Exact matches: ${rows.filter(r => r[6] === 'MATCHED').length}`);
  console.log(`Ambiguous matches: ${rows.filter(r => r[6] === 'AMBIGUOUS').length}`);
  console.log(`Missing matches: ${rows.filter(r => r[6] === 'MISSING').length}`);
  console.log(`\nReport saved at:\n${reportPath}`);
}

main()
  .catch(error => {
    console.error('Scan failed:', error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await sequelize.close();
  });
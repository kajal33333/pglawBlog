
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

const backupTable = 'posts_backup_local_images_20261028';
const applyMode = process.argv.includes('--apply');

const oldUrlPattern =
  /^https:\/\/www\.denwabackwaterescape\.com\/blog\/wp-content\/uploads\//i;

const contentUrlRegex =
  /https:\/\/www\.denwabackwaterescape\.com\/blog\/wp-content\/uploads\/[^\s"'<>]+/gi;

const manualMappings = {
  'forest-walking-trail-with-the-group-scaled.webp':
    '2026/09/forest-walking-trail-with-the-group-scaled-1.jpeg',

  'sloth-bear-scat-and-tiger-claw-marks.jpg':
    '2026/09/sloth-bear-scat-and-tiger-claw-marks.jpeg',

  'satpura-river-scaled.webp':
    '2026/09/satpura-river-scaled-1.jpeg',

  'birding-with-binoculars-scaled.webp':
    '2026/09/birding-with-binoculars-scaled-1.jpeg',

  'picnic-lunch-by-the-river.jpg':
    '2026/09/picnic-lunch-by-the-river.jpeg',

  'denwa-map-satpura-national-park.webp':
    '2026/09/denwa-map-satpura-national-park.jpeg',

  'Indian-Gaint-Squirrel-scaled.webp':
    '2026/09/Indian-Gaint-Squirrel-scaled-1.jpeg',

  'Boat2-scaled.webp':
    '2026/09/Boat2-scaled-1.jpeg',

  'sloth-bear-scaled.webp':
    '2026/09/sloth-bear-scaled-1.jpeg',

  'O2A3126_IG-1-1-scaled.webp':
    '2026/09/O2A3126_IG-1-1-scaled-1.jpeg',

  'dining-set-up-at-camp-scaled.webp':
    '2026/09/dining-set-up-at-camp-scaled-1.jpeg',

  'tents-with-night-sky-scaled.webp':
    '2026/09/tents-with-night-sky-scaled-1.jpeg',

  'denwa-room-scaled.webp':
    '2026/09/denwa-room-scaled-1.jpeg',

  'walking-through-the-jungle.jpg':
    '2026/09/walking-through-the-jungle.jpeg',

  'satpura-binoculars-sight.jpg':
    '2026/09/satpura-binoculars-sight.jpeg',

  'Rock-painting-1.webp':
    '2026/09/Rock-painting.jpeg'
};

const normalizedMappings = new Map(
  Object.entries(manualMappings).map(([name, relativePath]) => [
    name.toLowerCase(),
    relativePath
  ])
);

function containsOldUrl(value) {
  return typeof value === 'string' && oldUrlPattern.test(value);
}

async function main() {
  await sequelize.authenticate();

  if (!fs.existsSync(uploadsDir)) {
    throw new Error(`Uploads folder not found: ${uploadsDir}`);
  }

  const files = [];

  function scan(dir) {
    for (const item of fs.readdirSync(dir, {
      withFileTypes: true
    })) {
      const fullPath = path.join(dir, item.name);

      if (item.isDirectory()) {
        scan(fullPath);
      } else if (item.isFile()) {
        files.push(fullPath);
      }
    }
  }

  scan(uploadsDir);

  const fileMap = new Map();

  for (const file of files) {
    const filename = path.basename(file).toLowerCase();

    if (!fileMap.has(filename)) {
      fileMap.set(filename, []);
    }

    fileMap.get(filename).push(file);
  }

  const posts = await sequelize.query(
    `SELECT id, title, featuredImage, content
     FROM posts
     ORDER BY id`,
    { type: QueryTypes.SELECT }
  );

  // Confirm the existing backup is present and has matching row count.
  const backupRows = await sequelize.query(
    `SELECT COUNT(*) AS total FROM \`${backupTable}\``,
    { type: QueryTypes.SELECT }
  );

  const backupCount = Number(backupRows[0].total);

  if (backupCount !== posts.length) {
    throw new Error(
      `Backup check failed. Posts: ${posts.length}, ` +
      `backup: ${backupCount}. No changes made.`
    );
  }

  const changes = [];
  const missing = [];
  const updates = [];

  function localUrl(url, postId, field) {
    if (!containsOldUrl(url)) {
      return url;
    }

    const cleanUrl = url.split(/[?#]/)[0];
    const filename = path.basename(cleanUrl);
    const matches = fileMap.get(filename.toLowerCase()) || [];

    let selectedFile = null;

    // Use an exact filename only when it is unambiguous.
    if (matches.length === 1) {
      selectedFile = matches[0];
    } else {
      const mappedPath = normalizedMappings.get(
        filename.toLowerCase()
      );

      if (mappedPath) {
        const candidate = path.resolve(uploadsDir, mappedPath);
        const relativePath = path.relative(uploadsDir, candidate);

        const isInsideUploads =
          relativePath !== '..' &&
          !relativePath.startsWith(`..${path.sep}`) &&
          !path.isAbsolute(relativePath);

        if (
          isInsideUploads &&
          fs.existsSync(candidate) &&
          fs.statSync(candidate).isFile()
        ) {
          selectedFile = candidate;
        }
      }
    }

    if (!selectedFile) {
      missing.push({
        postId,
        field,
        url,
        matchingFiles: matches.length
      });

      return url;
    }

    const relative = path.relative(
      path.join(__dirname, 'public'),
      selectedFile
    ).split(path.sep).join('/');

    const newUrl = '/' + relative;

    changes.push({
      postId,
      field,
      oldUrl: url,
      newUrl
    });

    return newUrl;
  }

  // Build updated values in memory first. No database writes here.
  for (const post of posts) {
    const originalFeaturedImage = post.featuredImage;
    const originalContent = post.content;

    const newFeaturedImage = localUrl(
      originalFeaturedImage,
      post.id,
      'featuredImage'
    );

    // Replace URLs in the original HTML without rebuilding the HTML.
    const newContent = (originalContent || '').replace(
      contentUrlRegex,
      (oldUrl) => localUrl(oldUrl, post.id, 'content')
    );

    if (
      newFeaturedImage !== originalFeaturedImage ||
      newContent !== (originalContent || '')
    ) {
      updates.push({
        id: post.id,
        title: post.title,
        featuredImage: newFeaturedImage,
        content: newContent
      });
    }
  }

  const reportPath = path.join(
    __dirname,
    'local-image-preview.txt'
  );

  const report = [
    `Mode: ${applyMode ? 'APPLY' : 'PREVIEW ONLY'}`,
    `Posts scanned: ${posts.length}`,
    `Backup rows: ${backupCount}`,
    `Local image files scanned: ${files.length}`,
    `Posts requiring updates: ${updates.length}`,
    `URL replacements planned: ${changes.length}`,
    `Unmatched URLs: ${missing.length}`,
    '',
    'PLANNED REPLACEMENTS:',
    ...changes.map(
      (change) =>
        `Post ${change.postId} (${change.field})\n` +
        `${change.oldUrl}\n=> ${change.newUrl}\n`
    ),
    '',
    'UNMATCHED URLS:',
    ...missing.map(
      (item) =>
        `Post ${item.postId} (${item.field}), ` +
        `matching files=${item.matchingFiles}: ${item.url}`
    )
  ].join('\r\n');

  fs.writeFileSync(reportPath, report, 'utf8');

  console.log(report);
  console.log(`\nReport saved: ${reportPath}`);

  if (!applyMode) {
    console.log('\nPREVIEW ONLY: Database was NOT modified.');
    console.log('Review the report before applying changes.');
    return;
  }

  // Fail safely if even one image URL could not be resolved.
  if (missing.length > 0) {
    throw new Error(
      `${missing.length} URL(s) are unmatched. ` +
      'Database was NOT updated. Fix the mappings first.'
    );
  }

  if (updates.length === 0) {
    console.log('\nNo database changes are needed.');
    return;
  }

  console.log('\nApplying updates inside a database transaction...');

  await sequelize.transaction(async (transaction) => {
    for (const post of updates) {
      await sequelize.query(
        `UPDATE posts
         SET featuredImage = :featuredImage,
             content = :content,
             updatedAt = NOW()
         WHERE id = :id`,
        {
          replacements: {
            id: post.id,
            featuredImage: post.featuredImage,
            content: post.content
          },
          transaction
        }
      );
    }

    // Verify inside the transaction. Any failure triggers rollback.
    const verifyPosts = await sequelize.query(
      `SELECT id, featuredImage, content FROM posts`,
      {
        type: QueryTypes.SELECT,
        transaction
      }
    );

    const remaining = [];

    for (const post of verifyPosts) {
      if (containsOldUrl(post.featuredImage)) {
        remaining.push({
          id: post.id,
          field: 'featuredImage'
        });
      }

      if (containsOldUrl(post.content)) {
        remaining.push({
          id: post.id,
          field: 'content'
        });
      }
    }

    if (remaining.length > 0) {
      throw new Error(
        `Verification failed: ${JSON.stringify(remaining)}`
      );
    }
  });

  console.log('\nSUCCESS: Database transaction committed.');
  console.log(`Posts updated: ${updates.length}`);
  console.log(`URL replacements applied: ${changes.length}`);
  console.log('Remaining old URLs: 0');
}

main()
  .catch((error) => {
    console.error('\nERROR:', error.message);
    console.error('If the transaction failed, its updates were rolled back.');
    process.exitCode = 1;
  })
  .finally(async () => {
    await sequelize.close();
  });

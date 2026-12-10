
const mysql = require("mysql2/promise");

const DB_CONFIG = {
  host: "localhost",
  user: "root",
  password: "",
  database: "wordpress_db",
};

function decodeBasicHtmlEntities(value = "") {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#0*39;/g, "'")
    .replace(/&#8217;/g, "’")
    .replace(/&#8216;/g, "‘")
    .replace(/&#8220;/g, "“")
    .replace(/&#8221;/g, "”")
    .replace(/&nbsp;/g, " ");
}

async function runMigration() {
  let connection;

  try {
    connection = await mysql.createConnection(DB_CONFIG);

    console.log("Connected to database:", DB_CONFIG.database);
    console.log("Fetching published WordPress posts...");

    const [posts] = await connection.execute(`
      SELECT
        p.ID,
        p.post_title,
        p.post_name,
        p.post_content,
        p.post_excerpt,
        p.post_date,
        pm.meta_value AS thumbnail_id,
        image.guid AS featured_image
      FROM kanha_posts p
      LEFT JOIN kanha_postmeta pm
        ON pm.post_id = p.ID
        AND pm.meta_key = '_thumbnail_id'
      LEFT JOIN kanha_posts image
        ON image.ID = CAST(pm.meta_value AS UNSIGNED)
        AND image.post_type = 'attachment'
      WHERE p.post_type = 'post'
        AND p.post_status = 'publish'
      ORDER BY p.post_date DESC, p.ID DESC
    `);

    console.log(`Found ${posts.length} published WordPress posts.`);

    let imported = 0;
    let skipped = 0;

    for (const post of posts) {
      const title = decodeBasicHtmlEntities(post.post_title || "");
      const slug = (post.post_name || "").trim();

      if (!title || !slug) {
        console.log(`Skipped post ID ${post.ID}: missing title or slug`);
        skipped++;
        continue;
      }

      // Existing custom posts ko duplicate hone se bachao.
      const [existing] = await connection.execute(
        `SELECT id FROM posts
         WHERE slug = ? AND deletedAt IS NULL
         LIMIT 1`,
        [slug]
      );

      if (existing.length > 0) {
        console.log(`Skipped existing slug: ${slug}`);
        skipped++;
        continue;
      }

      const publishedAt =
        post.post_date && post.post_date !== "0000-00-00 00:00:00"
          ? post.post_date
          : null;

      const [result] = await connection.execute(
        `INSERT INTO posts (
          title,
          slug,
          excerpt,
          content,
          status,
          categoryId,
          authorId,
          featuredImage,
          publishedAt,
          createdAt,
          updatedAt,
          deletedAt
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW(), NULL)`,
        [
          title,
          slug,
          post.post_excerpt || null,
          post.post_content || "",
          "published",
          null,
          null,
          post.featured_image || null,
          publishedAt,
        ]
      );

      console.log(`Imported: ${title} (new ID: ${result.insertId})`);
      imported++;
    }

    console.log("\nMigration completed.");
    console.log(`Imported: ${imported}`);
    console.log(`Skipped: ${skipped}`);
    console.log("Existing custom posts were not deleted.");
  } catch (error) {
    console.error("Migration failed:", error.message);
    process.exitCode = 1;
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

runMigration();

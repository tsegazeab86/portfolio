
const connectDB = require('../config/db');
const data = require('./data');

async function run() {
  let pool;

  try {
    // Connect to MySQL
    pool = await connectDB();

    const tables = {
      projects: data.projects,
      skills: data.skills,
      experience: data.experience,
      education: data.education,
    };

    // Validate exported arrays
    for (const [name, records] of Object.entries(tables)) {
      if (!Array.isArray(records)) {
        throw new Error(
          `data.js must export "${name}" as an array.`
        );
      }
    }

    // Check that all expected MySQL tables exist.
    for (const table of Object.keys(tables)) {
      await pool.query(`SELECT 1 FROM \`${table}\` LIMIT 0`);
    }

    // WARNING: This removes existing records from these tables.
    // Use a database backup before running if you have important data.
    await pool.query('SET FOREIGN_KEY_CHECKS = 0');

    try {
      for (const table of Object.keys(tables)) {
        await pool.query(`DELETE FROM \`${table}\``);
      }
    } finally {
      await pool.query('SET FOREIGN_KEY_CHECKS = 1');
    }

    // Insert projects
    for (const p of data.projects) {
      await pool.execute(
        `INSERT INTO projects
        (title, slug, summary, description, category, techStack,
         image, githubUrl, liveUrl, featured, \`order\`)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          p.title,
          p.slug,
          p.summary || null,
          p.description || null,
          p.category || null,
          JSON.stringify(p.techStack || []),
          p.image || null,
          p.githubUrl || null,
          p.liveUrl || null,
          p.featured ? 1 : 0,
          p.order ?? 0,
        ]
      );
    }

    // Insert skills
    for (const s of data.skills) {
      await pool.execute(
        `INSERT INTO skills
        (name, category, level, \`order\`)
        VALUES (?, ?, ?, ?)`,
        [
          s.name,
          s.category,
          s.level ?? 0,
          s.order ?? 0,
        ]
      );
    }

    // Insert experience
    for (const x of data.experience) {
      await pool.execute(
        `INSERT INTO experience
        (role, organization, type, location, startDate, endDate,
         current, description, highlights, \`order\`)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          x.role,
          x.organization || null,
          x.type || null,
          x.location || null,
          x.startDate || null,
          x.endDate || null,
          x.current ? 1 : 0,
          x.description || null,
          JSON.stringify(x.highlights || []),
          x.order ?? 0,
        ]
      );
    }

    // Insert education
    for (const e of data.education) {
      await pool.execute(
        `INSERT INTO education
        (institution, credential, field, location, startDate, endDate,
         current, description, achievements, \`order\`)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          e.institution,
          e.credential || null,
          e.field || null,
          e.location || null,
          e.startDate || null,
          e.endDate || null,
          e.current ? 1 : 0,
          e.description || null,
          JSON.stringify(e.achievements || []),
          e.order ?? 0,
        ]
      );
    }

    console.log('Portfolio seeding completed successfully.');
    console.log(`Projects: ${data.projects.length}`);
    console.log(`Skills: ${data.skills.length}`);
    console.log(`Experience: ${data.experience.length}`);
    console.log(`Education: ${data.education.length}`);
  } catch (error) {
    console.error('Seeding failed:', error.message);
    process.exitCode = 1;
  } finally {
    if (pool) {
      await pool.end();
    }
  }
}

run();

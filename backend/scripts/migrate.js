const fs = require('fs');
const path = require('path');
const { Client } = require('pg');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });

const runMigrations = async () => {
  // Use the connection string provided in Supabase settings
  const connectionString = process.env.DATABASE_URL;

  if (!connectionString) {
    console.error('Error: DATABASE_URL environment variable is missing.');
    console.error('Please provide the direct Postgres connection string to Supabase (not the pooler URL for migrations).');
    process.exit(1);
  }

  const client = new Client({
    connectionString,
    ssl: {
      rejectUnauthorized: false
    }
  });

  try {
    console.log('Connecting to Supabase Database...');
    await client.connect();

    const migrationPath = path.resolve(__dirname, '../../supabase/migrations/001_initial_schema.sql');
    console.log(`Reading migration file from: ${migrationPath}`);
    const sql = fs.readFileSync(migrationPath, 'utf8');

    console.log('Executing migration script...');
    await client.query(sql);
    console.log('Migration executed successfully.');

  } catch (error) {
    console.error('Migration failed:', error);
  } finally {
    await client.end();
  }
};

runMigrations();

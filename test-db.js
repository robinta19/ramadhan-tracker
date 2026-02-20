const { Client } = require('pg');

const connectionString = "postgres://postgres.vmzoelabfwvudafsamfj:imantrack007@aws-1-ap-southeast-2.pooler.supabase.com:6543/postgres?sslmode=require";

async function testConnection() {
    const client = new Client({
        connectionString: connectionString,
    });

    try {
        console.log("Connecting to PostgreSQL...");
        await client.connect();
        console.log("Connected successfully!");

        const res = await client.query('SELECT NOW()');
        console.log("Query result:", res.rows[0]);

        await client.end();
        console.log("Connection closed.");
    } catch (err) {
        console.error("Connection error:", err.message);
        process.exit(1);
    }
}

testConnection();

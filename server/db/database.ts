import { createDatabase } from 'db0'
import sqlite from 'db0/connectors/better-sqlite3'
import { drizzle } from 'db0/integrations/drizzle'

// Initialize the db0 instance with the SQLite connector.
const db = createDatabase(sqlite({}))

// Create the drizzle instance based on the db0 connection.
export default drizzle(db)

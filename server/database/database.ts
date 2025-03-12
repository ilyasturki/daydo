import { createDatabase } from 'db0'
import { drizzle } from 'db0/integrations/drizzle'
import sqlite from 'db0/connectors/better-sqlite3'

// Initialize the db0 instance with the SQLite connector.
const db = createDatabase(sqlite({}))

// Create the drizzle instance based on the db0 connection.
export const useDB = () => drizzle(db)

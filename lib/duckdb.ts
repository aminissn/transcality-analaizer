import * as duckdb from '@duckdb/duckdb-wasm'

let db: duckdb.AsyncDuckDB | null = null
let conn: duckdb.AsyncDuckDBConnection | null = null

export async function initializeDuckDB(): Promise<duckdb.AsyncDuckDB> {
  if (db) return db

  const JSDELIVR_BUNDLES = duckdb.getJsDelivrBundles()

  const bundle = await duckdb.selectBundle(JSDELIVR_BUNDLES)
  
  const worker_url = URL.createObjectURL(
    new Blob([`importScripts("${bundle.mainWorker}");`], {
      type: 'text/javascript',
    })
  )

  const worker = new Worker(worker_url)
  const logger = new duckdb.ConsoleLogger()
  
  db = new duckdb.AsyncDuckDB(logger, worker)
  await db.instantiate(bundle.mainModule, bundle.pthreadWorker)
  
  URL.revokeObjectURL(worker_url)
  
  return db
}

export async function getConnection(): Promise<duckdb.AsyncDuckDBConnection> {
  if (!db) {
    await initializeDuckDB()
  }
  
  if (!conn) {
    conn = await db!.connect()
  }
  
  return conn
}

export async function executeQuery(sql: string): Promise<any[]> {
  const connection = await getConnection()
  
  try {
    const result = await connection.query(sql)
    return result.toArray().map(row => row.toJSON())
  } catch (error) {
    console.error('Query execution error:', error)
    throw error
  }
}

export async function createTableFromData(tableName: string, data: any[]): Promise<void> {
  if (!data || data.length === 0) {
    throw new Error('Cannot create table from empty data')
  }

  const connection = await getConnection()
  
  // Drop table if exists
  try {
    await connection.query(`DROP TABLE IF EXISTS ${tableName}`)
  } catch (e) {
    // Ignore error if table doesn't exist
  }

  // Insert data using DuckDB's JSON support
  const jsonData = JSON.stringify(data)
  await connection.query(`CREATE TABLE ${tableName} AS SELECT * FROM read_json_auto('${jsonData}')`)
}

export async function registerDataFrame(tableName: string, data: any[]): Promise<void> {
  if (!data || data.length === 0) {
    throw new Error('Cannot register empty data')
  }

  const connection = await getConnection()
  
  try {
    await connection.query(`DROP TABLE IF EXISTS ${tableName}`)
  } catch (e) {
    // Ignore
  }

  // Convert data to Arrow Table for better performance
  await db!.registerFileText(`${tableName}.json`, JSON.stringify(data))
  await connection.query(
    `CREATE TABLE ${tableName} AS SELECT * FROM read_json('${tableName}.json')`
  )
}



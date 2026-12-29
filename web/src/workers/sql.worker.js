import initSqlJs from "sql.js";

let SQLPromise;
async function getSQL() {
  if (!SQLPromise) {
    SQLPromise = initSqlJs({
      locateFile: file => `https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.13.0/${file}`
    });
  }
  return SQLPromise;
}

self.onmessage = async event => {
  const { setupScript = "", query = "" } = event.data;
  let db;
  try {
    const SQL = await getSQL();
    db = new SQL.Database();
    if (setupScript.trim()) db.run(setupScript);
    const started = performance.now();
    const results = db.exec(query);
    const executionTimeMs = performance.now() - started;
    const output = results.map(result => ({
      columns: result.columns,
      values: result.values.map(row => row.map(value => value === null ? null : value))
    }));
    self.postMessage({ success: true, results: output, executionTimeMs });
  } catch (error) {
    self.postMessage({ success: false, error: error.message });
  } finally {
    if (db) db.close();
  }
};

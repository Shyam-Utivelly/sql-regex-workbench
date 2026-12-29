export function executeSql(setupScript, query, timeoutMs = 1500) {
  return new Promise((resolve, reject) => {
    const worker = new Worker(new URL("../workers/sql.worker.js", import.meta.url), { type: "module" });
    const timer = setTimeout(() => {
      worker.terminate();
      reject(new Error("SQL execution timed out."));
    }, timeoutMs);
    worker.onmessage = event => {
      clearTimeout(timer);
      worker.terminate();
      resolve(event.data);
    };
    worker.onerror = error => {
      clearTimeout(timer);
      worker.terminate();
      reject(new Error(error.message || "SQL worker failed."));
    };
    worker.postMessage({ setupScript, query });
  });
}

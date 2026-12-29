export function executeRegex(pattern, flags, text, timeoutMs = 500) {
  return new Promise((resolve, reject) => {
    const worker = new Worker(new URL("../workers/regex.worker.js", import.meta.url), { type: "module" });
    const timer = setTimeout(() => {
      worker.terminate();
      reject(new Error("Regex execution exceeded the 500ms safety limit. Try simplifying the pattern."));
    }, timeoutMs);
    worker.onmessage = event => {
      clearTimeout(timer);
      worker.terminate();
      resolve(event.data);
    };
    worker.onerror = error => {
      clearTimeout(timer);
      worker.terminate();
      reject(new Error(error.message || "Regex worker failed."));
    };
    worker.postMessage({ pattern, flags, text });
  });
}

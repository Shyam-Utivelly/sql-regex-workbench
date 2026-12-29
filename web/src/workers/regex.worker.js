self.onmessage = ({ data }) => {
  const { pattern, flags = "g", text } = data;
  try {
    if (pattern.length > 500) throw new Error("Pattern is too long (500 character limit).");
    if (text.length > 100000) throw new Error("Input text is too long (100,000 character limit).");
    const safeFlags = [...new Set(flags.replace(/[^dgimsuvy]/g, ""))].join("");
    const regex = new RegExp(pattern, safeFlags.includes("g") ? safeFlags : safeFlags + "g");
    const matches = [];
    let match;
    while ((match = regex.exec(text)) !== null) {
      matches.push({
        value: match[0],
        index: match.index,
        end: match.index + match[0].length,
        groups: match.slice(1)
      });
      if (match[0] === "") regex.lastIndex++;
      if (matches.length >= 1000) break;
    }
    self.postMessage({ success: true, matches });
  } catch (error) {
    self.postMessage({ success: false, error: error.message });
  }
};

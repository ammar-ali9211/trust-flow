// Short display code for a MongoDB ObjectId — never show the full
// 24-character ID in main UI text. Example: "64f1a2b3c4d5e6f7a8b9c0d1" -> "#A8B9C0D1"
export function shortId(id) {
  if (!id) return "—";
  const s = String(id);
  return "#" + s.slice(-6).toUpperCase();
}

export default shortId;

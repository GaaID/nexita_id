// Only public browser credentials. Never return server keys or the full environment.
module.exports = function handler(req, res) {
  const url = process.env.SUPABASE_URL || "";
  const key = process.env.SUPABASE_PUBLISHABLE_KEY || "";
  res.setHeader("Cache-Control", "no-store");
  if (!/^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/i.test(url) || !/^sb_publishable_[\w-]+$/.test(key)) {
    return res.status(200).json({ configured: false });
  }
  return res.status(200).json({ url, key });
};

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { text, title, url } = req.body;

  if (!text) {
    return res.status(400).json({ error: "No text provided" });
  }

  return res.status(200).json({
    tldr: "This is a short explanation of the selected text.",
    points: [
      "Key point one",
      "Key point two",
      "Key point three"
    ],
    actions: [
      "Decide if this impacts you",
      "Share if relevant"
    ]
  });
}

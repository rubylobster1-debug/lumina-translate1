export default function handler(req, res) {
  if (req.method === 'POST') {
    const { text, targetLang } = req.body;

    res.status(200).json({
      translated: ${text} ? ()
    });
  } else {
    res.status(405).json({ error: 'Method not allowed' });
  }
}

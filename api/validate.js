export default function handler(req, res) {
    const { key } = req.query;

    const validKeys = ["ABC123", "TESTKEY"];

    if (!key) return res.status(400).json({ success: false });

    if (validKeys.includes(key)) {
        return res.status(200).json({ success: true });
    }

    return res.status(403).json({ success: false });
}

let keys = ["ABC123", "TESTKEY"];

export default function handler(req, res) {


    if (req.method === "GET") {
        const { key } = req.query;

        if (!key) {
            return res.status(400).json({ success: false, message: "No key provided" });
        }

        if (keys.includes(key)) {
            return res.status(200).json({ success: true });
        } else {
            return res.status(403).json({ success: false });
        }
    }
    if (req.method === "POST") {
        const SECRET = "k4e0y4s";

        if (req.headers.authorization !== SECRET) {
            return res.status(401).json({ success: false, message: "Unauthorized" });
        }

        const { key } = req.body;

        if (!key) {
            return res.status(400).json({ success: false, message: "No key provided" });
        }

        if (keys.includes(key)) {
            return res.status(400).json({ success: false, message: "Key already exists" });
        }

        keys.push(key);

        return res.status(200).json({ success: true, message: "Key added" });
    }
    return res.status(405).json({ success: false, message: "Method not allowed" });
}

export default async function handler(req, res) {
    const { phone } = req.query;

    if (!phone) {
        return res.status(400).json({ message: "Telefon raqam kiritilmadi" });
    }

    const WEBHOOK = "https://byd.bitrix24.kz/rest/9/h2t0kiggfyxiw8e7/";

    try {
        const url = `${WEBHOOK}crm.contact.list?filter[PHONE]=${encodeURIComponent(phone)}`;

        const response = await fetch(url);
        const result = await response.json();

        if (result.result && result.result.length > 0) {
            return res.status(200).json({ message: "Mijoz mavjud" });
        } else {
            return res.status(200).json({ message: "Mijoz topilmadi" });
        }

    } catch (error) {
        return res.status(500).json({ message: "Xato yuz berdi", error: error.toString() });
    }
}

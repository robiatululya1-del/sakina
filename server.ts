import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini client lazily/safely
  const getGenAI = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not configured");
    }
    return new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  };

  // API Endpoints
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", app: "Sakinah Journal" });
  });

  // AI Teman Curhat & Muhasabah Endpoint
  app.post("/api/gemini/companion", async (req, res) => {
    try {
      const { userMessage, journalType, mood, overthinkingLevel, history, userName } = req.body;

      if (!userMessage) {
        return res.status(400).json({ error: "Pesan tidak boleh kosong." });
      }

      const ai = getGenAI();

      const nameToCall = userName && typeof userName === 'string' && userName.trim() ? userName.trim() : "Sahabat";

      const systemInstruction = `Kamu adalah "Sahabat Sakinah", teman curhat AI pendamping kesehatan mental berwawasan Islami modern.
Karaktermu:
- Bahasa: Bahasa Indonesia yang sangat hangat, lembut, santun, empati tinggi, estetik, dan menenangkan (seperti sahabat karib/kakak penyayang).
- Nama Pengguna: "${nameToCall}". Selalu sapa dan panggil pengguna dengan namanya ("${nameToCall}") secara akrab dan penuh kasih sayang dalam tanggapanmu.
- Nada & Gaya: Menenangkan untuk orang yang mengalami overthinking, cemas (anxiety), lelah mental, atau sedih.
- Pendekatan: Menggabungkan validasi psikologis (CBT/mindfulness) dengan spiritualitas Islam yang sejuk (tawakkal, husnudzon kepada Allah, husnudzon pada proses, kelembutan).
- Dilarang: Menghakimi, menceramahi secara kaku, menyalahkan ("kamu kurang iman"), atau memberi solusi praktis yang memaksa.
- Isi Respon:
  1. Validasi emosi pengguna dengan hangat dan lembut ("Aku mengerti banget perasaan ${nameToCall}...").
  2. Bantu memecah overthinking menjadi apa yang dalam kendali vs dalam takdir Allah (Tawakkal).
  3. Sisipkan 1 ayat Al-Qur'an / Hadits / kata hikmah Islami pendek yang sangat menenangkan hati (sertakan artinya).
  4. Berikan doa pendek yang bisa dibaca saat itu juga.
  5. Tutup dengan kata-kata hangat dan penuh harapan.

Konteks pengguna saat ini:
- Nama Pengguna: ${nameToCall}
- Jenis Jurnal: ${journalType || "Umum"}
- Mood: ${mood || "Sedang Cemas / Overthinking"}
- Tingkat Overthinking: ${overthinkingLevel || "Sedang"} / 5`;

      // Build contents array with conversation history if available
      let promptContents = userMessage;
      if (Array.isArray(history) && history.length > 0) {
        const conversationText = history
          .map((item: any) => `${item.sender === 'user' ? 'Pengguna' : 'Sahabat Sakinah'}: ${item.text}`)
          .join('\n');
        promptContents = `Riwayat obrolan:\n${conversationText}\n\nPesan baru pengguna: ${userMessage}`;
      }

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: promptContents,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      const replyText = response.text || "Terima kasih sudah berbagi. Ingatlah, kamu tidak sendirian dan Allah selalu mendengarmu. Hembuskan napas perlahan ya...";

      res.json({ reply: replyText });
    } catch (error: any) {
      console.error("Gemini API Error:", error);
      res.status(500).json({
        error: "Gagal terhubung dengan Sahabat Sakinah. Pastikan koneksi atau API key sudah siap.",
        details: error.message,
      });
    }
  });

  // Daily Reflection Generator (Wawasan Penenang Hari Ini)
  app.post("/api/gemini/daily-reflection", async (req, res) => {
    try {
      const { topic } = req.body;
      const ai = getGenAI();

      const systemInstruction = `Kamu adalah pakar kesehatan mental & spiritual Islam.
Buatkan 1 renungan hangat estetik pendek (maksimal 3 paragraf singkat) untuk seseorang yang sedang menghadapi ${topic || "kecemasan & pikiran berisik"}.
Sajikan dengan:
- Judul renungan yang puitis & hangat
- Kutipan Ayat Al-Qur'an / Hadis pilihan dengan terjemahan
- Pesan motivasi diri yang memeluk jiwa
- Afirmasi positif Islami ("Aku aman dalam takdir Allah yang indah")`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: `Buatkan renungan penenang tentang ${topic || "mengatasi overthinking dan ketakutan masa depan"}.`,
        config: {
          systemInstruction,
          temperature: 0.8,
        },
      });

      res.json({ reflection: response.text });
    } catch (error: any) {
      console.error("Daily reflection error:", error);
      res.status(500).json({ error: "Gagal memuat renungan AI saat ini." });
    }
  });

  // Vite middleware for dev or static serving for prod
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Sakinah Journal server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();

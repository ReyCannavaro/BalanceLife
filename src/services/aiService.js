const GROQ_API_KEY = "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"; 

export const getAIAnalysis = async (activities) => {
  if (!activities || activities.length === 0) return "Input data dulu bosku!";

  const activitySummary = activities.map(a => `- ${a.activityName}: ${a.duration} menit`).join(', ');

  try {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${GROQ_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        "model": "llama-3.1-8b-instant", 
        "messages": [
          {
            "role": "user",
            "content": `Kamu adalah asisten kesehatan mental yang cerdas dan jujur. Analisis data aktivitas ini: ${activitySummary}. Jika datanya aneh atau tidak logis (seperti tidur 24 jam), berikan teguran yang lucu dan sarkas dalam Bahasa Indonesia santai. Jika normal, berikan 1 saran keseimbangan hidup yang sangat bermanfaat.`
          }
        ],
        "max_tokens": 500,
        "temperature": 0.8 
      })
    });

    const data = await response.json();

    if (data.choices && data.choices[0]) {
      return data.choices[0].message.content;
    } else {
      console.log("Detail Error Groq:", data);
      return "Model sedang diupdate, coba klik sekali lagi!";
    }
  } catch (error) {
    return "Koneksi Error! Cek internet kamu.";
  }
};
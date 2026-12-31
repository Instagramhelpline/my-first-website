exports.handler = async (event) => {

    if (event.httpMethod !== "POST") {
        return {
            statusCode: 405,
            body: JSON.stringify({
                error: "Method not allowed"
            })
        };
    }

    try {

        const { message, history = [] } = JSON.parse(event.body);

        const apiKey = process.env.GEMINI_API_KEY;

        if (!apiKey) {
            throw new Error("API key is not configured");
        }

        const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${apiKey}`,
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({

                    system_instruction: {
                        parts: [{
                            text: "You are Mitra AI, a helpful and intelligent AI assistant. Answer naturally in the same language as the user. You understand Hindi, English and Hinglish. Give clear and useful answers."
                        }]
                    },

                    contents: [
                        ...history,
                        {
                            role: "user",
                            parts: [{ text: message }]
                        }
                    ]

                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            return {
                statusCode: response.status,
                body: JSON.stringify({
                    error: data.error?.message || "Gemini API error"
                })
            };
        }

        const reply =
            data.candidates?.[0]?.content?.parts
                ?.map(part => part.text || "")
                .join("") || "No response received.";

        return {
            statusCode: 200,
            body: JSON.stringify({
                reply: reply
            })
        };

    } catch (error) {

        return {
            statusCode: 500,
            body: JSON.stringify({
                error: error.message
            })
        };

    }

};

export default async function handler(req, res) {
	if (req.method !== "POST") {
		res.setHeader("Allow", "POST");

		return res.status(405).json({
			error: {
				message: "Only POST requests are allowed."
			}
		});
	}

	const apiKey = "sk-saauf-yotRHiZNuUyg0DtDXU2vvzqSZAkkAJUnOJytFpVG8mI";

	if (!apiKey) {
		return res.status(500).json({
			error: {
				message: "Server API key is not configured."
			}
		});
	}

	try {
		const response = await fetch("https://ai.saauf.xyz/v1/chat/completions", {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				"Authorization": `Bearer ${apiKey}`
			},
			body: JSON.stringify(req.body)
		});

		const data = await response.json().catch(() => ({
			error: {
				message: "API returned an invalid JSON response."
			}
		}));

		return res.status(response.status).json(data);
	} catch (error) {
		console.error("Upstream API error:", error);

		return res.status(502).json({
			error: {
				message: "Could not connect to the upstream AI API."
			}
		});
	}
}

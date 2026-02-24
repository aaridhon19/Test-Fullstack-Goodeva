import { Injectable, Logger } from "@nestjs/common";

@Injectable()
export class AiService {
    private readonly logger = new Logger(AiService.name);
    private readonly ollamaUrl = process.env.OLLAMA_URL || "http://localhost:11434/api/generate";
    private readonly model = "llama3";

    async generateRecommendation(problemDesc: string): Promise<string> {
        try {
            const response = await fetch(this.ollamaUrl, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    model: this.model,
                    prompt: `
                            You are a software engineer.
                            Give short and practical technical advice (max 5 sentences).

                            Problem:
                            ${problemDesc}
                                    `,
                    stream: false,
                }),
            });

            if (!response.ok) {
                throw new Error(`Ollama error: ${response.statusText}`);
            }

            const data = await response.json();

            return data.response ?? "No recommendation generated.";
        } catch (error) {
            this.logger.error("Ollama error", error);
            return "AI service is currently unavailable.";
        }
    }
}
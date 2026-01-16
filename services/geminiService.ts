
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async visualizeLandscape(base64Image: string, instructions: string): Promise<string> {
    try {
      // Use the flash image model for high-speed image editing
      const model = 'gemini-2.5-flash-image';
      
      const prompt = `
        You are an expert landscape architect and photorealistic editor.
        Task: Take the provided property image and modify it according to these instructions: "${instructions}".
        
        Guidelines:
        - Maintain the exact structure, windows, and color of the existing house/building.
        - Replace only the yard, lawn, garden beds, and driveway as requested.
        - Ensure lighting, shadows, and textures (grass, stone, wood, leaves) look realistic and match the original photo's time of day.
        - The end result should look like a professional high-end landscape photography shot.
        - Do not add watermarks or artificial borders.
      `;

      const imagePart = {
        inlineData: {
          mimeType: 'image/png', // Input is base64 string
          data: base64Image.split(',')[1] || base64Image,
        },
      };

      const textPart = {
        text: prompt
      };

      const response: GenerateContentResponse = await this.ai.models.generateContent({
        model: model,
        contents: { parts: [imagePart, textPart] },
      });

      // Find the image part in the response
      let resultBase64 = '';
      if (response.candidates && response.candidates[0].content.parts) {
        for (const part of response.candidates[0].content.parts) {
          if (part.inlineData) {
            resultBase64 = `data:image/png;base64,${part.inlineData.data}`;
            break;
          }
        }
      }

      if (!resultBase64) {
        throw new Error("No image was generated in the response.");
      }

      return resultBase64;
    } catch (error) {
      console.error("Gemini Visualization Error:", error);
      throw error;
    }
  }
}

export const geminiService = new GeminiService();

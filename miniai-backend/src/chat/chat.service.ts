import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { GoogleGenAI } from '@google/genai';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class ChatService {
  private readonly genAI: GoogleGenAI;

  constructor(private configService: ConfigService) {
    const apiKey = this.configService.get<string>('GEMINI_API_KEY');

    if (!apiKey) {
      throw new Error('GEMINI_API_KEY is missing from environment variables');
    }

    this.genAI = new GoogleGenAI({ apiKey });
  }

  async sendMessage(message: string) {
    try {
      const response = await this.genAI.models.generateContent({
        model: 'gemini-3.5-flash-lite',
        contents: message,
      });

      return {
        reply: response.text,
      };
    } catch (error) {
      console.error('Gemini API Error:', error);
      throw new InternalServerErrorException('Failed to generate AI response');
    }
  }
}

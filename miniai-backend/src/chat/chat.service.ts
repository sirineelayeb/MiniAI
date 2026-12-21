import { Injectable } from '@nestjs/common';

@Injectable()
export class ChatService {
  sendMessage(message: string) {
    return {
      response: `Hello! You said: ${message}`,
    };
  }
}

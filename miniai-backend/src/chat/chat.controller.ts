import { Controller, Post, Body } from '@nestjs/common';
import { ChatService } from './chat.service.js';
import { SendMessageDto } from './dto/send-message.dto.js';

@Controller('chat')
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @Post()
  sendMessage(@Body() body: SendMessageDto) {
    return this.chatService.sendMessage(body.message);
  }
}

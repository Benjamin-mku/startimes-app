import { Controller, Get, Post, Put, Body, Param } from '@nestjs/common';
import { FeedbackService } from './feedback.service';

@Controller('feedback')
export class FeedbackController {
  constructor(private service: FeedbackService) {}

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Post()
  create(@Body() dto: any) {
    return this.service.create(dto);
  }

  @Put(':id/reply')
  reply(@Param('id') id: string, @Body() dto: { response: string }) {
      return this.service.reply(+id, dto.response);
  }
}
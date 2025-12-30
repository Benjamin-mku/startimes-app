import { Controller, Get, Post, Body, Put, Param } from '@nestjs/common';
import { PromotionsService } from './promotions.service';

@Controller('promotions')
export class PromotionsController {
  constructor(private service: PromotionsService) {}

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Post()
  create(@Body() dto: any) {
    return this.service.create(dto);
  }

  @Get('generate-ai')
  generateAi() {
      return this.service.generateAiStrategy();
  }

  @Put(':id/toggle')
  toggle(@Param('id') id: string) {
      return this.service.toggleActive(+id);
  }
}

import { Controller, Get, Post, Param, Body } from '@nestjs/common';
import { AiService } from './ai.service';

@Controller('ai')
export class AiController {
  constructor(private service: AiService) {}

  @Get('recommend/:userId')
  recommend(@Param('userId') id: string) {
    return this.service.recommendPackage(+id);
  }

  @Get('predict-revenue')
  async predict() {
      return this.service.predictRevenue();
  }

  @Get('segmentation')
  async segmentation() {
      return this.service.getSegmentation();
  }

  @Get('insights')
  async getInsights() {
      return this.service.getUserBehaviorPredictions();
  }

  @Post('suggest-reply')
  suggestReply(@Body() dto: { content: string }) {
      const suggestion = this.service.suggestResponse(dto.content);
      return { suggestion };
  }
}
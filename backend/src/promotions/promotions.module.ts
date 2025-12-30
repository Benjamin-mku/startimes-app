import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Promotion } from './promotion.entity';
import { PromotionsService } from './promotions.service';
import { PromotionsController } from './promotions.controller';
import { AiModule } from '../ai/ai.module';

@Module({
  imports: [TypeOrmModule.forFeature([Promotion]), AiModule],
  providers: [PromotionsService],
  controllers: [PromotionsController],
})
export class PromotionsModule {}

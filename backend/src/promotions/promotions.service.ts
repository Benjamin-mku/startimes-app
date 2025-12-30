import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Promotion } from './promotion.entity';
import { AiService } from '../ai/ai.service';

@Injectable()
export class PromotionsService {
  constructor(
    @InjectRepository(Promotion)
    private repo: Repository<Promotion>,
    private aiService: AiService
  ) {}

  findAll() {
    return this.repo.find({ order: { createdAt: 'DESC' } });
  }

  create(dto: any) {
    return this.repo.save(dto);
  }

  async generateAiStrategy() {
      return this.aiService.generatePromotionStrategy();
  }

  async toggleActive(id: number) {
      const promo = await this.repo.findOneBy({ id });
      if(promo) {
          promo.isActive = !promo.isActive;
          await this.repo.save(promo);
      }
      return promo;
  }
}

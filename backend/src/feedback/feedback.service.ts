import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Feedback } from './feedback.entity';
import { AiService } from '../ai/ai.service';

@Injectable()
export class FeedbackService {
  constructor(
    @InjectRepository(Feedback)
    private repo: Repository<Feedback>,
    private aiService: AiService
  ) {}

  async create(feedbackData: any) {
    const analysis = this.aiService.analyzeSentiment(feedbackData.content);
    
    const feedback = this.repo.create({
        ...feedbackData,
        sentiment: analysis.sentiment,
        priority: analysis.priority
    });
    
    return this.repo.save(feedback);
  }

  findAll() {
    return this.repo.find({ order: { createdAt: 'DESC' }, relations: ['user'] });
  }

  async reply(id: number, response: string) {
      await this.repo.update(id, { 
          response, 
          status: 'Responded' 
      });
      return this.repo.findOneBy({ id });
  }
}
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StatsService } from './stats.service';
import { StatsController } from './stats.controller';
import { User } from '../users/user.entity';
import { Package } from '../packages/package.entity';
import { Channel } from '../channels/channel.entity';
import { Feedback } from '../feedback/feedback.entity';

@Module({
  imports: [TypeOrmModule.forFeature([User, Package, Channel, Feedback])],
  providers: [StatsService],
  controllers: [StatsController],
})
export class StatsModule {}

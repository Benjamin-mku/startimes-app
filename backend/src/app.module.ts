import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { PackagesModule } from './packages/packages.module';
import { ChannelsModule } from './channels/channels.module';
import { AiModule } from './ai/ai.module';
import { AuthModule } from './auth/auth.module';
import { FeedbackModule } from './feedback/feedback.module';
import { PromotionsModule } from './promotions/promotions.module';
import { PaymentModule } from './payment/payment.module';
import { StatsModule } from './stats/stats.module'; // <--- Added
import { User } from './users/user.entity';
import { Package } from './packages/package.entity';
import { Channel } from './channels/channel.entity';
import { Feedback } from './feedback/feedback.entity';
import { Promotion } from './promotions/promotion.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'startimes.db',
      entities: [User, Package, Channel, Feedback, Promotion],
      synchronize: true,
    }),
    UsersModule,
    PackagesModule,
    ChannelsModule,
    AiModule,
    AuthModule,
    FeedbackModule,
    PromotionsModule,
    PaymentModule,
    StatsModule, // <--- Added
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

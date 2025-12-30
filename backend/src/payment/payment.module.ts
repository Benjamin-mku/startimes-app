import { Module } from '@nestjs/common';
import { PaymentService } from './payment.service';
import { PaymentController } from './payment.controller';
import { UsersModule } from '../users/users.module';
import { PackagesModule } from '../packages/packages.module';

@Module({
  imports: [UsersModule, PackagesModule],
  providers: [PaymentService],
  controllers: [PaymentController],
})
export class PaymentModule {}
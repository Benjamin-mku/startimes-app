import { Controller, Post, Body } from '@nestjs/common';
import { PaymentService } from './payment.service';

@Controller('payment')
export class PaymentController {
  constructor(private service: PaymentService) {}

  @Post('verify')
  verify(@Body() dto: { smartcardNumber: string }) {
      return this.service.verifySmartcard(dto.smartcardNumber);
  }

  @Post('pay')
  pay(@Body() dto: { smartcardNumber: string, packageCode: string, amount: number, phone: string, userId?: number }) {
      return this.service.paySubscription(dto);
  }
}
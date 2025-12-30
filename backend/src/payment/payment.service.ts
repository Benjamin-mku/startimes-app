import { Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { PackagesService } from '../packages/packages.service';

@Injectable()
export class PaymentService {
  constructor(
      private usersService: UsersService,
      private packagesService: PackagesService
  ) {}
  
  async verifySmartcard(smartcardNumber: string) {
    if (smartcardNumber.length === 11) {
        return {
            success: true,
            data: {
                Customer_Name: "MUGISHA Jean Claude",
                Status: "Active",
                Current_Bouquet: "Nova",
                Balance: 0
            }
        };
    } else {
        return { success: false, message: "Invalid Smartcard Number. Must be 11 digits." };
    }
  }

  async paySubscription(dto: { smartcardNumber: string, packageCode: string, amount: number, phone: string, userId?: number }) {
      console.log(`Processing Payment: ${dto.amount} RWF for Smartcard ${dto.smartcardNumber} via VTpass`);

      // Find the package by name (mocking variation_code logic)
      const packages = await this.packagesService.findAll();
      const pkg = packages.find(p => p.name === dto.packageCode);

      await new Promise(resolve => setTimeout(resolve, 1500));

      if (dto.userId && pkg) {
          // ACTIVATE SUBSCRIPTION ON SUCCESS
          await this.usersService.setSubscription(dto.userId, pkg.id);
      }

      return {
          success: true,
          message: "Transaction Successful",
          data: {
              requestId: "VTP-" + Date.now(),
              amount: dto.amount,
              transaction_date: new Date().toISOString(),
              purchased_code: "TOKEN-" + Math.floor(Math.random() * 1000000)
          }
      };
  }
}
import { Module } from '@nestjs/common';
import { AiService } from './ai.service';
import { AiController } from './ai.controller';
import { UsersModule } from '../users/users.module';
import { PackagesModule } from '../packages/packages.module';

@Module({
  imports: [UsersModule, PackagesModule],
  providers: [AiService],
  controllers: [AiController],
  exports: [AiService], // <--- Added Export
})
export class AiModule {}
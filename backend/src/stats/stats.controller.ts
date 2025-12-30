import { Controller, Get } from '@nestjs/common';
import { StatsService } from './stats.service';

@Controller('stats')
export class StatsController {
  constructor(private readonly statsService: StatsService) {}

  @Get('admin')
  getAdminStats() {
    return this.statsService.getAdminStats();
  }

  @Get('staff')
  getStaffStats() {
    return this.statsService.getStaffStats();
  }
}

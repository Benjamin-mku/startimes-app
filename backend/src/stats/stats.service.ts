import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../users/user.entity';
import { Package } from '../packages/package.entity';
import { Channel } from '../channels/channel.entity';
import { Feedback } from '../feedback/feedback.entity';

@Injectable()
export class StatsService {
  constructor(
    @InjectRepository(User) private userRepo: Repository<User>,
    @InjectRepository(Package) private packageRepo: Repository<Package>,
    @InjectRepository(Channel) private channelRepo: Repository<Channel>,
    @InjectRepository(Feedback) private feedbackRepo: Repository<Feedback>,
  ) {}

  async getAdminStats() {
    const totalUsers = await this.userRepo.count();
    const activeUsers = await this.userRepo.countBy({ isActive: true });
    const totalChannels = await this.channelRepo.count();
    const totalPackages = await this.packageRepo.count();
    const feedbacks = await this.feedbackRepo.count();
    
    // Revenue calculation (Mocked based on active clients and their packages)
    const clientsWithPackages = await this.userRepo.find({ 
        where: { role: 'client' as any }, 
        relations: ['currentPackage'] 
    });
    
    const monthlyRevenue = clientsWithPackages.reduce((acc, user) => {
        return acc + (user.currentPackage ? Number(user.currentPackage.price) : 0);
    }, 0);

    return {
      totalUsers,
      activeUsers,
      totalChannels,
      totalPackages,
      feedbacks,
      revenue: monthlyRevenue
    };
  }

  async getStaffStats() {
      const totalClients = await this.userRepo.countBy({ role: 'client' as any });
      const activeChannels = await this.channelRepo.count();
      const pendingFeedback = await this.feedbackRepo.countBy({ status: 'Pending' });
      
      return {
          totalClients,
          activeChannels,
          pendingFeedback
      };
  }
}

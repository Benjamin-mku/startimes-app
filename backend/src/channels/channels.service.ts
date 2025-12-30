import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Channel } from './channel.entity';

@Injectable()
export class ChannelsService implements OnModuleInit {
  constructor(@InjectRepository(Channel) private repo: Repository<Channel>) {}

  async onModuleInit() {
    const count = await this.repo.count();
    // Only seed if empty to avoid FK issues on restart
    if (count === 0) {
        await this.seed();
    }
  }

  async seed() {
    console.log('Seeding StarTimes Rwanda Comprehensive Channel List...');
    const channels = [
        { name: 'RTV (Rwanda TV)', category: 'News', channelNumber: 725 },
        { name: 'TV1 Rwanda', category: 'Entertainment', channelNumber: 773 },
        { name: 'TV10', category: 'Entertainment', channelNumber: 774 },
        { name: 'BTN TV', category: 'Lifestyle', channelNumber: 782 },
        { name: 'ISIBO TV', category: 'Entertainment', channelNumber: 784 },
        { name: 'Isango TV', category: 'Entertainment', channelNumber: 785 },
        { name: 'Authentic TV', category: 'Religious', channelNumber: 786 },
        { name: 'KC2 (Kigali Channel 2)', category: 'Youth', channelNumber: 787 },
        { name: 'Flash TV', category: 'Entertainment', channelNumber: 789 },
        { name: 'Ganza TV', category: 'Local Movies', channelNumber: 460 },
        { name: 'ST Movies Plus', category: 'Movies', channelNumber: 100 },
        { name: 'ST Movies', category: 'Movies', channelNumber: 101 },
        { name: 'ST Nollywood Plus', category: 'Movies', channelNumber: 102 },
        { name: 'ST Novela E', category: 'Drama', channelNumber: 130 },
        { name: 'ST Novela E Plus', category: 'Drama', channelNumber: 131 },
        { name: 'ST Sino Drama', category: 'Drama', channelNumber: 132 },
        { name: 'ST Nollywood Epic', category: 'Movies', channelNumber: 133 },
        { name: 'ST Sports Focus', category: 'Sports', channelNumber: 240 },
        { name: 'ST Sports Arena HD', category: 'Sports', channelNumber: 241 },
        { name: 'ST Sports Life', category: 'Sports', channelNumber: 243 },
        { name: 'ST Beta Sports', category: 'Sports', channelNumber: 244 },
        { name: 'ST World Football', category: 'Sports', channelNumber: 245 },
        { name: 'ST Sports Premium', category: 'Sports', channelNumber: 246 },
        { name: 'ST Kids', category: 'Kids', channelNumber: 350 },
        { name: 'ST Toons', category: 'Kids', channelNumber: 351 },
        { name: 'Cartoon Network', category: 'Kids', channelNumber: 352 },
        { name: 'ST Kasi Music', category: 'Music', channelNumber: 400 },
        { name: 'ST Gospel', category: 'Music', channelNumber: 401 },
        { name: 'BBC News', category: 'News', channelNumber: 300 },
        { name: 'Al Jazeera', category: 'News', channelNumber: 301 },
        { name: 'Sky News', category: 'News', channelNumber: 302 },
        { name: 'National Geographic', category: 'Documentary', channelNumber: 220 }
    ];

    for (const c of channels) {
        await this.repo.save(c);
    }
  }

  findAll() { return this.repo.find({ relations: ['package'], order: { channelNumber: 'ASC' } }); }
  create(dto: any) { return this.repo.save(dto); }
}
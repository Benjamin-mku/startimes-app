import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Package } from './package.entity';

@Injectable()
export class PackagesService implements OnModuleInit {
  constructor(
    @InjectRepository(Package)
    private repo: Repository<Package>,
  ) {}

  async onModuleInit() {
     const count = await this.repo.count();
     // If we have data, we only reset if we want to force the new list
     // For this prototype, we use a simple check
     if (count === 0) {
         await this.seed();
     }
  }

  async seed() {
     console.log('Seeding StarTimes Packages (Antenna & Satellite)...');
     
     // Antenna (DTT)
     await this.repo.save({ name: 'Nova (Antenna)', description: 'Affordable basic channels', price: 3000 });
     await this.repo.save({ name: 'Basic (Antenna)', description: 'Essential local & news', price: 5000 });
     await this.repo.save({ name: 'Classic (Antenna)', description: 'Premium sports & entertainment', price: 8000 });
     
     // Satellite (DTH)
     await this.repo.save({ name: 'Nova (Satellite)', description: 'Digital satellite starter', price: 3500 });
     await this.repo.save({ name: 'Smart (Satellite)', description: 'Family favorite sports & kids', price: 10000 });
     await this.repo.save({ name: 'Super (Satellite)', description: 'The ultimate VIP 4K experience', price: 20000 });
     await this.repo.save({ name: 'Chinese', description: 'Mandarin language premium content', price: 25000 });
  }

  findAll() { return this.repo.find({ relations: ['channels'] }); }
  create(dto: any) { return this.repo.save(dto); }
  update(id: number, dto: any) { return this.repo.update(id, dto); }
  remove(id: number) { return this.repo.delete(id); }
}

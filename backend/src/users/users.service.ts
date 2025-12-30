import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User, UserRole } from './user.entity';
import { Package } from '../packages/package.entity';

@Injectable()
export class UsersService implements OnModuleInit {
  constructor(
    @InjectRepository(User) private usersRepository: Repository<User>,
    @InjectRepository(Package) private packageRepository: Repository<Package>,
  ) {}

  async onModuleInit() {
    await this.seed();
  }

  findAll(): Promise<User[]> {
    return this.usersRepository.find({ relations: ['currentPackage'] });
  }

  findOne(email: string): Promise<User | null> {
    return this.usersRepository.findOne({ where: { email }, relations: ['currentPackage'] });
  }
  
  async findOneById(id: number): Promise<User | null> {
      return this.usersRepository.findOne({ where: { id }, relations: ['currentPackage'] });
  }

  async create(user: Partial<User>): Promise<User> {
    const newUser = this.usersRepository.create(user);
    return this.usersRepository.save(newUser);
  }

  async update(id: number, user: Partial<User>): Promise<void> {
    await this.usersRepository.update(id, user);
  }

  async remove(id: number): Promise<void> {
    await this.usersRepository.delete(id);
  }

  // New Method: Set Subscription
  async setSubscription(userId: number, packageId: number) {
      const pkg = await this.packageRepository.findOneBy({ id: packageId });
      if (!pkg) throw new Error('Package not found');

      // Set expiry to 30 days from now
      const expiry = new Date();
      expiry.setDate(expiry.getDate() + 30);

      await this.usersRepository.update(userId, { 
          currentPackage: pkg, 
          subscriptionExpiry: expiry 
      });
      
      return this.usersRepository.findOne({ where: { id: userId }, relations: ['currentPackage'] });
  }
  
  async seed() {
    const count = await this.usersRepository.count();
    if (count === 0) {
      console.log('Seeding users...');
      await this.create({ name: 'Admin User', email: 'admin@startimes.rw', password: '123', phoneNumber: '0780000000', role: UserRole.ADMIN, isActive: true });
      await this.create({ name: 'Staff Member', email: 'staff@startimes.rw', password: '123', phoneNumber: '0781111111', role: UserRole.STAFF, isActive: true });
      await this.create({ name: 'John Doe', email: 'client@startimes.rw', password: '123', phoneNumber: '0782222222', role: UserRole.CLIENT, isActive: true, preferences: JSON.stringify(["Sports", "News"]) });
    }
  }
}
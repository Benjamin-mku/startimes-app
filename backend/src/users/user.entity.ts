import { Entity, Column, PrimaryGeneratedColumn, ManyToOne } from 'typeorm';
import { Package } from '../packages/package.entity';

export enum UserRole {
  ADMIN = 'admin',
  STAFF = 'staff',
  CLIENT = 'client',
}

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @Column({ nullable: true })
  phoneNumber: string;

  @Column({
    type: 'simple-enum',
    enum: UserRole,
    default: UserRole.CLIENT
  })
  role: UserRole;

  @Column({ default: true })
  isActive: boolean;

  @Column({ nullable: true })
  preferences: string;

  // New Fields for Subscription Tracking
  @ManyToOne(() => Package, { nullable: true, eager: true }) // Eager loads package details
  currentPackage: Package;

  @Column({ nullable: true })
  subscriptionExpiry: Date;
}
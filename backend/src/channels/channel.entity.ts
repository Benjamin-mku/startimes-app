import { Entity, Column, PrimaryGeneratedColumn, ManyToOne } from 'typeorm';
import { Package } from '../packages/package.entity';

@Entity()
export class Channel {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  category: string; 

  @Column({ nullable: true })
  channelNumber: number; // LCN (Logical Channel Number)

  @ManyToOne(() => Package, pkg => pkg.channels, { nullable: true })
  package: Package;
}
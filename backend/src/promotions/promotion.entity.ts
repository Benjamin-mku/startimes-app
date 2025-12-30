import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn } from 'typeorm';

@Entity()
export class Promotion {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column()
  content: string;

  @Column()
  targetGroup: string; // 'All', 'New', 'Loyal', 'At Risk'

  @Column({ default: true })
  isActive: boolean;

  @Column({ nullable: true })
  aiGenerated: boolean;

  @CreateDateColumn()
  createdAt: Date;
}

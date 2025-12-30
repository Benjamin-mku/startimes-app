import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, ManyToOne } from 'typeorm';
import { User } from '../users/user.entity';

@Entity()
export class Feedback {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  content: string;

  @Column()
  category: string; 

  @Column({ nullable: true })
  sentiment: string;

  @Column({ nullable: true })
  priority: string;

  @Column({ nullable: true })
  response: string; // Staff reply

  @Column({ default: 'Pending' })
  status: string; // Pending, Responded, Closed

  @CreateDateColumn()
  createdAt: Date;

  @ManyToOne(() => User, user => user.id)
  user: User;
}
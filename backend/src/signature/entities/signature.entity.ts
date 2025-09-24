import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('signatures')
export class SignatureEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  contractId: string;

  @Column()
  companyName: string;

  @Column('decimal', { precision: 10, scale: 2 })
  price: number;

  @Column()
  validityDate: string;

  @Column('decimal', { precision: 10, scale: 2 })
  amount: number;

  @Column('decimal', { precision: 10, scale: 2 })
  noncomplianceFee: number;

  @Column()
  signaturePath: string;

  @Column()
  pdfPath: string;

  @Column()
  ip: string;

  @Column()
  userAgent: string;

  @CreateDateColumn()
  signedAt: Date;
}

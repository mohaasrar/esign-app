import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SignatureService } from './signature.service';
import { SignatureController } from './signature.controller';
import { SignatureEntity } from './entities/signature.entity';

@Module({
  imports: [TypeOrmModule.forFeature([SignatureEntity])],
  controllers: [SignatureController],
  providers: [SignatureService],
})
export class SignatureModule {}

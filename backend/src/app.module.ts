import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { SignatureModule } from './signature/signature.module';
import { SignatureEntity } from './signature/entities/signature.entity';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DATABASE_HOST || 'localhost',
      port: parseInt(process.env.DATABASE_PORT) || 5432,
      username: process.env.DATABASE_USERNAME || 'esign_user',
      password: process.env.DATABASE_PASSWORD || 'esign_password',
      database: process.env.DATABASE_NAME || 'esign_db',
      entities: [SignatureEntity],
      synchronize: true, // Only for development
    }),
    SignatureModule,
  ],
})
export class AppModule {}

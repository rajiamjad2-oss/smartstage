import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { StagesService } from './stages.service';
import { StagesController } from './stages.controller';

@Module({
  imports: [PrismaModule],
  controllers: [StagesController],
  providers: [StagesService],
})
export class StagesModule {}

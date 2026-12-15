import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class StagesService {
  constructor(private readonly prisma: PrismaService) {}

  list(ville?: string) {
    return this.prisma.stage.findMany({
      where: { ville },
      orderBy: { id: 'asc' },
    });
  }

  async one(id: number) {
    const stage = await this.prisma.stage.findUnique({ where: { id } });
    if (!stage) throw new NotFoundException('Stage introuvable');
    return stage;
  }

  create(data: Prisma.StageCreateInput) {
    return this.prisma.stage.create({ data });
  }

  update(id: number, data: Partial<Prisma.StageCreateInput>) {
    return this.prisma.stage
      .update({ where: { id }, data })
      .catch(this.handleMissing);
  }

  remove(id: number) {
    return this.prisma.stage
      .delete({ where: { id } })
      .catch(this.handleMissing);
  }

  private handleMissing(this: void, error: unknown): never {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === 'P2025'
    ) {
      throw new NotFoundException('Stage introuvable');
    }
    throw error;
  }
}

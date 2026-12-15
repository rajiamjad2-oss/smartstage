import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { StagesService } from './stages.service';

const limits = {
  titre: 150,
  entreprise: 100,
  ville: 100,
  domaine: 100,
  duree: 50,
  description: Infinity,
};
type Fields = Record<keyof typeof limits, string>;

function fields(body: unknown, partial: false): Fields;
function fields(body: unknown, partial: true): Partial<Fields>;
function fields(body: unknown, partial: boolean) {
  if (
    !body ||
    typeof body !== 'object' ||
    Array.isArray(body) ||
    !Object.keys(body).length
  ) {
    throw new BadRequestException('Offre vide ou invalide');
  }
  const result: Partial<Fields> = {};
  for (const key of Object.keys(body)) {
    if (!Object.hasOwn(limits, key))
      throw new BadRequestException('Champ inconnu');
  }
  for (const key of Object.keys(limits) as (keyof Fields)[]) {
    if (partial && !Object.hasOwn(body, key)) continue;
    const value = (body as Fields)[key];
    if (
      typeof value !== 'string' ||
      !value.trim() ||
      value.trim().length > limits[key]
    ) {
      throw new BadRequestException('Champ invalide : ' + key);
    }
    result[key] = value.trim();
  }
  return result;
}

function stageId(id: number) {
  if (id < 1 || id > 2147483647)
    throw new BadRequestException('Identifiant invalide');
  return id;
}

@Controller('stages')
export class StagesController {
  constructor(private readonly stages: StagesService) {}

  @Get()
  list() {
    return this.stages.list();
  }

  @Get('ville/:ville')
  byCity(@Param('ville') ville: string) {
    return this.stages.list(ville);
  }

  @Get(':id')
  one(@Param('id', ParseIntPipe) id: number) {
    return this.stages.one(stageId(id));
  }

  @Post()
  create(@Body() body: unknown) {
    return this.stages.create(fields(body, false));
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() body: unknown) {
    return this.stages.update(stageId(id), fields(body, true));
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.stages.remove(stageId(id));
  }
}

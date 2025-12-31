import { Controller, Get, HttpCode, HttpStatus, Param } from '@nestjs/common';
import { ScryfallService } from '../services/scryfall.service';

@Controller('/cards')
export class ScryfallController {
  constructor(private readonly scryfallservice: ScryfallService) {}

  @Get('/:nome')
  @HttpCode(HttpStatus.OK)
  findByNome(@Param('nome') nome: string): Promise<any> {
    return this.scryfallservice.findByNome(nome);
  }
}

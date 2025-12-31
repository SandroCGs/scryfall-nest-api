import { HttpService } from '@nestjs/axios';
import { Injectable } from '@nestjs/common';

@Injectable()
export class ScryfallService {
  private config = {
    headers: {
      'User-Agent': 'scryfall-nest-api',
      Accept: '*/*',
    },
  };
  constructor(private readonly httpService: HttpService) {}

  async findByNome(nome: string): Promise<any> {
    const resposta = await this.httpService.axiosRef.get(
      `https://api.scryfall.com/cards/search?order=name&q=${nome}`,
      this.config,
    );
    console.log(resposta.data);

    const cartas = resposta.data.data.map(({ name, mana_cost }) => ({
      name,
      mana_cost,
    }));

    return cartas;
  }
}

import { HttpService } from '@nestjs/axios';
import { Injectable, InternalServerErrorException } from '@nestjs/common';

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
    //console.log('🟡 NOME RECEBIDO:', nome);

    try {
      const resposta = await this.httpService.axiosRef.get(
        `https://api.scryfall.com/cards/search?order=name&q=${nome}`,
        {
          ...this.config,
          validateStatus: () => true, //axios para de transformaro 404 em 500
        },
      );

      //console.log('🟢 STATUS DA API:', resposta.status);
      //console.log('🟢 OBJETO DA RESPOSTA:', resposta.data.object);
      if (resposta.data.object === 'error' && resposta.data.status === 404) {
        return [];
      } else if (
        resposta.data.object === 'error' &&
        resposta.data.status !== 404
      ) {
        //console.log('🔴 ERRO DA API:', resposta.data.details);
        const status = resposta.data.status;
        const message = resposta.data.details;
        throw new InternalServerErrorException(
          `Scryfall error ${status}: ${message}`,
        );
      }

      const cartas = resposta.data.data.map(({ name, mana_cost }) => ({
        name,
        mana_cost,
      }));

      //console.log('🟢 CARTAS RETORNADAS:', cartas.length);
      return cartas;
    } catch (error) {
      if (error instanceof InternalServerErrorException) {
        throw error;
      }

      throw new InternalServerErrorException(
        'Erro inesperado ao buscar cartas na Scryfall',
      );
    }
  }
}

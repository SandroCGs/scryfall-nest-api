import { HttpModule } from '@nestjs/axios';
import { Module } from '@nestjs/common';
import { ScryfallService } from './services/scryfall.service';
import { ScryfallController } from './controllers/scryfall.controller';

@Module({
  imports: [HttpModule],
  providers: [ScryfallService],
  controllers: [ScryfallController],
  exports: [],
})
export class ScryfallModule {}

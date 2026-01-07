import { Module } from '@nestjs/common';
import { TransacaoController } from './transacao.controller';
import { CreateTransacaoUseCase } from 'src/modules/transacao/useCases/createTransacaoUseCase';

@Module({
  imports: [],
  controllers: [TransacaoController],
  providers: [CreateTransacaoUseCase],
})
export class TransacaoModule {}

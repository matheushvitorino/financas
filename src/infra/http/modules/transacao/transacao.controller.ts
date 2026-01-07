import { Body, Controller, Post } from '@nestjs/common';
import { CreateTransacaoUseCase } from 'src/modules/transacao/useCases/createTransacaoUseCase';
import { CreateTransacaoBody } from './dtos/createTransacaoBody';

@Controller('transacoes')
export class TransacaoController {
  constructor(private createTransacaoUseCase: CreateTransacaoUseCase) {}

  @Post()
  async createTransacao(@Body() body: CreateTransacaoBody) {
    const { valor, descricao, tipo } = body;

    const transacao = await this.createTransacaoUseCase.execute({
      valor,
      descricao,
      tipo,
    });

    return transacao;
  }
}

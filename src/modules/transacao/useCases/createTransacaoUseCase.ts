import { Injectable } from '@nestjs/common';
import { TransacaoRepository } from '../repositories/transacaoRepository';
import { Transacao } from '../entities/Transacao';
import { Decimal } from '@prisma/client/runtime/library';
import { TipoTransacao } from 'generated/prisma/enums';
interface CreateTransacaoInterface {
  valor: Decimal;
  descricao: string;
  tipo: TipoTransacao;
}

@Injectable()
export class CreateTransacaoUseCase {
  constructor(private transacaoRepository: TransacaoRepository) {}
  async execute({ valor, descricao, tipo }: CreateTransacaoInterface) {
    const transacao = new Transacao({
      valor,
      descricao,
      tipo,
    });
    await this.transacaoRepository.create(transacao);
  }
}

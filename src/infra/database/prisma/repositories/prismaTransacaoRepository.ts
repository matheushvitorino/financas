import { Transacao } from 'src/modules/transacao/entities/Transacao';
import { TransacaoRepository } from 'src/modules/transacao/repositories/transacaoRepository';
import { PrismaService } from '../prisma.service';
import { PrismaTransacaoMapper } from '../mappers/PrismaTransacaoMapper';

export class PrismaTransacaoRepository implements TransacaoRepository {
  constructor(private prisma: PrismaService) {}

  async create(transacao: Transacao): Promise<void> {
    const _transacao = PrismaTransacaoMapper.toPrisma(transacao);
    await this.prisma.transacao.create({
      data: _transacao,
    });
  }
}

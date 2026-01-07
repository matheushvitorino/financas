import { TransacaoCreateInput } from 'src/generated/models';
import { Transacao } from 'src/modules/transacao/entities/Transacao';

export class PrismaTransacaoMapper {
  static toPrisma({
    id,
    valor,
    data,
    descricao,
    tipo,
  }: Transacao): TransacaoCreateInput {
    return { id, valor, data, descricao, tipo };
  }
}

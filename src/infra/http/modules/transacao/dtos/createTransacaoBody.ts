import { Decimal } from '@prisma/client/runtime/binary';
import { TipoTransacao } from 'generated/prisma/enums';

export class CreateTransacaoBody {
  valor: Decimal;
  descricao: string;
  tipo: TipoTransacao;
}

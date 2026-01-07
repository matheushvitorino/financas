import { Decimal } from '@prisma/client/runtime/library';
import { randomUUID } from 'crypto';
import { TipoTransacao } from 'generated/prisma/enums';
import { Replace } from 'src/utils/replace';

interface TransacaoSchema {
  valor: Decimal;
  data: Date;
  descricao: string;
  tipo: TipoTransacao;
}

export class Transacao {
  private props: TransacaoSchema;
  private _id: string;

  constructor(props: Replace<TransacaoSchema, { data?: Date }>, id?: string) {
    this.props = {
      ...props,
      data: props.data || new Date(),
    };
    this._id = id || randomUUID();
  }

  get id(): string {
    return this._id;
  }

  get valor(): Decimal {
    return this.props.valor;
  }

  get data(): Date {
    return this.props.data;
  }

  get descricao(): string {
    return this.props.descricao;
  }

  set valor(valor: Decimal) {
    this.valor = valor;
  }

  set descricao(descricao: string) {
    this.descricao = descricao;
  }

  get tipo(): TipoTransacao {
    return this.props.tipo;
  }

  set tipo(tipo: TipoTransacao) {
    this.tipo = tipo;
  }
}

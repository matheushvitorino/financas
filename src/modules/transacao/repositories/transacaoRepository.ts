import { Transacao } from '../entities/Transacao';

export abstract class TransacaoRepository {
  abstract create(transacao: Transacao): Promise<void>;
}

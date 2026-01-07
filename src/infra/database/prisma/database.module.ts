import { Module } from '@nestjs/common';
import { TransacaoRepository } from 'src/modules/transacao/repositories/transacaoRepository';
import { PrismaTransacaoRepository } from './repositories/prismaTransacaoRepository';
import { PrismaService } from './prisma.service';

@Module({
  providers: [
    PrismaService,
    {
      provide: TransacaoRepository,
      useClass: PrismaTransacaoRepository,
    },
  ],
  exports: [TransacaoRepository],
})
export class DatabaseModule {}

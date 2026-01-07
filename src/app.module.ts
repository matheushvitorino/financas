import { Module } from '@nestjs/common';
import { TransacaoController } from './infra/http/modules/transacao/transacao.controller';
import { DatabaseModule } from './infra/database/prisma/database.module';
import { CreateTransacaoUseCase } from './modules/transacao/useCases/createTransacaoUseCase';

@Module({
  imports: [DatabaseModule],
  controllers: [TransacaoController],
  providers: [CreateTransacaoUseCase],
})
export class AppModule {}

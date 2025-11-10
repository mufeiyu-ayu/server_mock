import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { GameManageModule } from './game-manage/game-manage.module';

@Module({
  imports: [GameManageModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

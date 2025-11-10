import { Module } from '@nestjs/common';
import { GameManageService } from './game-manage.service';
import { GameManageController } from './game-manage.controller';

@Module({
  controllers: [GameManageController],
  providers: [GameManageService],
})
export class GameManageModule {}

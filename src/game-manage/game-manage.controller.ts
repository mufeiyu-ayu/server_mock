import { Controller, Get, Post, Body, Param, HttpCode } from '@nestjs/common';
import { GameManageService } from './game-manage.service';
import { ListDto } from './dto/update-game-manage.dto';

@Controller('game-manage')
export class GameManageController {
  constructor(private readonly gameManageService: GameManageService) {}

  @Get()
  findAll() {}

  @Get(':id')
  findOne(@Param('id') id: string) {
    // return this.gameManageService.findOne(+id);
    return `res- ${id}`;
  }
  @Post('list')
  @HttpCode(200)
  list(@Body() body: ListDto) {
    // console.log(body);
    // return [
    //   {
    //     id: 1,
    //     name: '游戏1',
    //   },
    //   {
    //     id: 2,
    //     name: '游戏2',
    //   },
    //   {
    //     id: 3,
    //     name: '游戏3',
    //   },
    //   {
    //     id: 4,
    //     name: '游戏4',
    //   },
    // ];
    // 延迟 3 秒返回
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          { id: 1, name: '游戏1' },
          { id: 2, name: '游戏2' },
          { id: 3, name: '游戏3' },
          { id: 4, name: '游戏4' },
          { id: 5, name: '游戏5' },
          { id: 6, name: '游戏6' },
          { id: 7, name: '游戏7' },
          { id: 8, name: '游戏8' },
          { id: 9, name: '游戏9' },
          { id: 10, name: '游戏10' },
        ]);
      }, 2000);
    });
  }
}

import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  /**
   * 获取 Hello World
   * @returns Hello World
   */
  getHello(): string {
    return 'Hello World!jack';
  }
}

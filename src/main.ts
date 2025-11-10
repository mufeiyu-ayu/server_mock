import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { NestExpressApplication } from '@nestjs/platform-express';
import { HttpExceptionFilter } from './common/filter';
import { TransformInterceptor } from './common/response';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule, {
    // cors: true,
  });
  app.setGlobalPrefix('api'); // 设置全局前缀
  app.useStaticAssets('public', { prefix: '/static' });
  app.useGlobalFilters(new HttpExceptionFilter()); // 全局异常过滤器
  app.useGlobalInterceptors(new TransformInterceptor()); // 全局响应拦截器
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // 只保留在 DTO 中定义的字段
      forbidNonWhitelisted: true, // 如果出现 DTO 里没定义的字段就抛出异常
      forbidUnknownValues: true, // 防止传入非对象值等情况
      transform: true, // 自动类型转换（结合 @Type 使用）
    }),
  );
  await app.listen(3008);
}
bootstrap();

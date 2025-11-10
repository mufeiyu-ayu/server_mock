import { IsInt, IsNotEmpty } from 'class-validator';
import { Type } from 'class-transformer';

export class ListDto {
  @IsInt({ message: 'page 必须是整数' })
  @IsNotEmpty({ message: 'page 不能为空' })
  // 参数必须是 page
  @Type(() => Number)
  page: number;

  @IsInt({ message: 'pageSize 必须是整数' })
  @IsNotEmpty({ message: 'pageSize 不能为空' })
  pageSize: number;
}

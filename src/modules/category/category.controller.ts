import { Controller, Get } from '@nestjs/common';

@Controller('category')
export class CategoryController {

 @Get('/')
 list() {
  return {message: 'All categories'};
 }
  


}

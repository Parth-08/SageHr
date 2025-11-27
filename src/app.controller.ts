import { Controller, Get, Param,Post,Body } from '@nestjs/common';
import { AppService } from './app.service';
import type EmployeInterface from './interfaces/employee';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('api/employee')
  getEmployee():any{
    return this.appService.getEmployees();
  }

  @Get('api/employee/:id')
  getEmployeeById(@Param('id') id:number):any{
    return this.appService.getEmployeesById(id);
  }

   @Post('api/employee')
   addEmployee(@Body() body:EmployeInterface):any{
    return this.appService.addEmployee(body);
  }

}

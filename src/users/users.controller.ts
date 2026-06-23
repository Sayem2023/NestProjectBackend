import {
  Controller,
  Get,
  Param,
  Post,
  Query,
  ParseIntPipe,
  DefaultValuePipe,
  Body,
  ParseBoolPipe,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDTo } from './dtos/create-user.dto';
//root-> http://localhost:3000/users
@Controller('users')
export class UsersController {
  //without pagination
  // @Get()
  // getUsers(@Query() query: any) {
  //   const usersService = new UsersService();
  //   if (query.gender) {
  //     return (
  //       usersService
  //         .getAllUsers()
  //         .filter((u) => u.gender === query.gender)
  //     );
  //   }

  // get users with pagination
  //http://localhost:3000/users -> default limit=10&page=1
  //http://localhost:3000/users?limit=30&page=3
  @Get()
  getUsers() {
    const usersService = new UsersService();
    return usersService.getAllUsers();
  }

  // @Get(':id/:name/:gender?')
  // getUserById(@Param() param: any) {
  //   console.log(param); //if @Param() have no parameter it returns object
  // }

  //without pipes
  // @Get(':id')
  // getUserById(@Param('id') id: any) {
  //   const usersService = new UsersService();
  //   return usersService.getUserById(+id);
  // }

  @Get(':id')
  getUserById(@Param('id', ParseIntPipe) id: number) {
    const usersService = new UsersService();
    return usersService.getUserById(id);
  }

  // @Post()
  // postUser() {
  //   const user = {
  //     id: 3,
  //     name: 'merry',
  //     age: 23,
  //     gender: 'female',
  //     isMarried: false,
  //   };
  //   const usersService = new UsersService();
  //   usersService.createUser(user);
  //   return 'A user has been created';
  // }

  @Post()
  // createUser(@Body(new ValidationPipe()) user: CreateUserDTo) {
  createUser(@Body() user: CreateUserDTo) {
    // const usersService = new UsersService();
    // usersService.createUser(user);
    return user;
  }
}

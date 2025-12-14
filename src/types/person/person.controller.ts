import { Controller, Get, Post, Put, Body, Delete, Param, Patch } from '@nestjs/common';
import { PersonService } from './person.service';
import { Person } from './entities/person.entity';
import { CreatePersonDto } from './dto/create.person.dto';
import { ApiTags, ApiResponse, ApiBody, ApiParam } from '@nestjs/swagger';

@ApiTags('Persons')
@Controller('persons')
export class PersonController {
  constructor(private readonly personService: PersonService) {}

  @Get('')
  @ApiResponse({ status: 200, description: 'Gives list.', type: [Person] })
  public async viewList(): Promise<Person[]> {
    return await this.personService.viewList();
  }

  @Post('')
  @ApiBody({ type: CreatePersonDto })
  @ApiResponse({
    status: 201,
    description: 'New person added.',
    type: Person,
    example: {
      name: 'kevser',
      id: 121,
      number: '4535',
    },
  })
  public async addNewPerson(@Body() data: CreatePersonDto) {
    return  this.personService.addNewPerson(data);
  }

  @Delete(':personId')
  @ApiParam({ name: 'personId', type: Number, description: 'Person ID to delete' })
  @ApiResponse({ status: 200, description: 'Person deleted' })
  @ApiResponse({
    status: 404,
    description: 'Person not found',
    example: {
      status: false,
      error: {
        httpCode: 404,
        message: 'Person not found in db',
      },
    },
  })
  async deletePerson(@Param('personId') id: number) {
    await this.personService.deletePerson(id);
    return {message: 'Person deleted'};
  }

  @Put(':personId')
  @ApiParam({ name: 'personId', type: Number, description: 'Person ID to Update'})
  async updatedPerson(@Param('personId') id: number, @Body() updatedPerson: any): Promise<Person> {
    return await this.personService.putPerson(id, updatedPerson);
  }

  @Patch(':personId')
  @ApiParam({ name: 'personId', type: Number, description: 'Person ID to update partially'})
  patchPerson(@Param('personId') id: number, @Body() updateParts: any): Promise<Person>{
    return this.personService.patchPerson(id, updateParts);
  }
}

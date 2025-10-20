import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { CreatePersonDto } from './dto/create-person.dto';

export class Person{
  Name : string;
  Number : string;
  Id : number;
}
@Injectable()
export class AppService {
  private people: Person[] = [];

  viewList(): any[] {
    return this.people.map(p => ({
    id: p.Id,
    name: p.Name,
    number: p.Number
    }));
  }

  addNewPerson(data: CreatePersonDto): Person{
    const human = new Person;
    human.Id = data.id;
    human.Name = data.name;
    human.Number = data.phone;
    this.people.push(human);
    return human;
  }

  deletePerson(id: number): boolean {
    const index = this.people.findIndex(p => p.Id === id);
    if (index === -1) return false;
    this.people.splice(index, 1);
    return true;
  }

  putPerson(id: number, updatedPerson: any): Person{
    const index = this.people.findIndex(p => p.Id === id);
    if(index === -1){
      throw new HttpException('Person not found', HttpStatus.NOT_FOUND);
    }
    this.people[index] = {
      Id: this.people[index].Id,
      ...updatedPerson
    };
    return this.people[index];
  }

  patchPerson(id: number, patchParts: any): Person{
     const index = this.people.findIndex(p => p.Id === id);
    if(index === -1){
      throw new HttpException('Person not found', HttpStatus.NOT_FOUND);
    }
    this.people[index] = {
      Id: this.people[index].Id,
      ...patchParts
    };
    return this.people[index];
  }
}

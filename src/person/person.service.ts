import { Injectable } from '@nestjs/common';
import { Person } from './entities/person.entity';
import { CreatePersonDto } from './dto/create-person.dto';

@Injectable()
export class PersonService {
  private people: Person[] = [];

  viewList(): Person[] {
    return this.people;
  }

  addNewPerson(data: CreatePersonDto): Person {
    const newPerson: Person = {
      Id: this.people.length + 1,
      Name: data.name,
      Number: data.number,
    };
    this.people.push(newPerson);
    return newPerson;
  }

  deletePerson(id: number): boolean {
    const index = this.people.findIndex((p) => p.Id === id);
    if (index === -1) return false;
    this.people.splice(index, 1);
    return true;
  }

  putPerson(id: number, updated: any): Person | null {
    const person = this.people.find((p) => p.Id === id);
    if (!person) return null;
    person.Name = updated.name;
    person.Number = updated.number;
    return person;
  }

  patchPerson(id: number, updateParts: any): Person | null {
    const person = this.people.find((p) => p.Id === id);
    if (!person) return null;
    if (updateParts.name) person.Name = updateParts.name;
    if (updateParts.number) person.Number = updateParts.number;
    return person;
  }
}

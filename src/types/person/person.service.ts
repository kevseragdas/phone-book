import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Person } from './entities/person.entity';
import { CreatePersonDto } from './dto/create.person.dto';

@Injectable()
export class PersonService {
  constructor(
    @InjectRepository(Person)
    private personRepo: Repository<Person>,
  ) {}

  async viewList(): Promise<Person[]> {
    return this.personRepo.find();
  }

  async addNewPerson(data: CreatePersonDto): Promise<Person> {
    const person = this.personRepo.create({
      name: data.name,
      number: data.number,
    });
    return this.personRepo.save(person);
  }

  async deletePerson(id: number): Promise<void> {
    await this.personRepo.delete(id);
  }

  async putPerson(id: number, updated: any): Promise<Person> {
    const person = await this.personRepo.findOneBy({id});
    if(!person) {
      throw new NotFoundException('Person not found');
    }
    person.name = updated.name;
    person.number = updated.number;

    return this.personRepo.save(person);
  }

  async patchPerson(id: number, updateParts: any): Promise<Person>{
    const person = await this.personRepo.findOneBy({id});
    if(!person){
      throw new NotFoundException('Person not found');
    }

    if(updateParts.name) person.name = updateParts.name;
    if(updateParts.number) person.number = updateParts.number;

    return this.personRepo.save(person)
  }
  async findOne(id: number): Promise<Person>{
    const person = await this.personRepo.findOneBy({ id });
    if(!person) {throw new NotFoundException('Person nto found');}

    return person;
  }
}

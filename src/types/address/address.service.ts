import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Address } from './entities/address.entity';
import { CreateAddressDto } from './dto/create.address.dto';
import { PersonService } from '../person/person.service';
import { Person } from '../person/entities/person.entity';
import { assert } from 'console';

@Injectable()
export class AddressService{
    constructor(
        @InjectRepository(Address)
        private addressRepo: Repository<Address>,
        private personService: PersonService
    ) {}

    async addAddress(data: CreateAddressDto): Promise<Address> {
        const person = await this.personService.findOne(data.personId);
        if(!person){
            throw new NotFoundException('Person not found');
        }
        const address = this.addressRepo.create({
            city : data.city,
            street : data.street,
            postalCode : data.postalCode,
            person : person
    })
        return  await this.addressRepo.save(address);
    } 
    async deleteAddress(id: number): Promise<void>{
        await this.addressRepo.delete(id);
    }

    async putAddress(id: number, updated: any): Promise<Address>{
        const address = await this.addressRepo.findOneBy({ id });
        if(!address) {throw new Error('Address not found');}

        address.city = updated.city,
        address.street = updated.street,
        address.postalCode = updated.postalCode

        return await this.addressRepo.save(address);
    }

    async patchAddress(id: number, updated: any): Promise<Address>{
        const address = await this.addressRepo.findOneBy({ id });
        if(!address) {throw Error('Address not found')};

        if(address.city) { address.city = updated.city};
        if(address.street) { address.street = updated.street};
        if(address.postalCode) { address.postalCode = updated.postalCode};
        
        return await this.addressRepo.save(address);
    }
}
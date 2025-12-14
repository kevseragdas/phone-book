import { Controller, Get, Post, Put, Body, Delete, Param, Patch } from '@nestjs/common';
import { CreateAddressDto } from './dto/create.address.dto';
import { AddressService } from './address.service';
import { Address } from './entities/address.entity';
import { ApiBody, ApiParam, ApiResponse } from '@nestjs/swagger';

@Controller('address')
export class AddressController {
    constructor(private readonly addressService: AddressService){}

    @Post('')
    @ApiBody({type: CreateAddressDto})
    public async addAddress(@Body() data: CreateAddressDto): Promise<Address>{
        return this.addressService.addAddress(data);
    }

    @Delete(':personId')
    @ApiResponse({ status: 200, description: 'Person deleted '})
    public async deleteAddress(@Param('personId') id: number) {
        await this.addressService.deleteAddress(id);
        return {message: 'Person deleted'};
    }

    @Put(':personId')
    @ApiParam( {name: 'personId', type: Number, description: 'person id to add address'} )
    @ApiBody({ type: CreateAddressDto})
    public async putAddress(@Param('personId') id: number, @Body() updateParts: any): Promise<Address>{
        return this.addressService.putAddress(id, updateParts);
    }

    @Patch(':personId')
    @ApiParam({ name: 'personId', type: Number, description: 'person id to patch'})
    @ApiBody({ type: CreateAddressDto})
    public async patchPerson(@Param('perosnId') id: number, @Body() updateParts: any): Promise<Address>{
        return await this.addressService.patchAddress(id, updateParts);
    }
}

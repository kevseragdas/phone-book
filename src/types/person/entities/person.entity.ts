import { Entity, Column, PrimaryGeneratedColumn, OneToOne } from 'typeorm';
import { Address } from 'src/types/address/entities/address.entity';

@Entity()
export class Person {
	@PrimaryGeneratedColumn()
	id: number;

	@Column()
	name: string;

	@Column()
	number: string;

	@OneToOne(() => Address, (address) => address.person)
	address: Address;
}

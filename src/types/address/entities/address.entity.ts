import { Entity, PrimaryGeneratedColumn, Column, OneToOne, JoinColumn } from "typeorm";
import { Person } from 'src/types/person/entities/person.entity';

@Entity()
export class Address {
	@PrimaryGeneratedColumn()
	id: number;

	@Column()
	city: string;

	@Column()
	street: string;

	@Column()
	postalCode: string;

	@OneToOne(() => Person, (person) => person.address)
	@JoinColumn()
	person: Person;
}
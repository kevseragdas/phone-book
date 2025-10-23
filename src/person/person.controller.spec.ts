import { Test, TestingModule } from '@nestjs/testing';
import { PersonController } from './person.controller';
import { PersonService } from './person.service';
import { CreatePersonDto } from './dto/create-person.dto';

describe('PersonController', () => {
  let personController: PersonController;
  let personService: PersonService;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [PersonController],
      providers: [PersonService],
    }).compile();

    personController = app.get<PersonController>(PersonController);
    personService = app.get<PersonService>(PersonService);
  });

  describe('view-list', () => {
    it('should return an empty array initially', () => {
      expect(personController.viewList()).toEqual([]);
    });
  });
});

import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from '../src/app.module';

describe('PersonController (e2e)', () => {
  let app: INestApplication;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it('/persons (GET)', () => {
    return request(app.getHttpServer())
      .get('/persons')
      .expect(200)
      .expect([]); // Başlangıçta boş liste dönecek
  });

  it('/persons (POST)', async () => {
    const newPerson = { name: 'Ahmet', number: '12345' };
    const response = await request(app.getHttpServer())
      .post('/persons')
      .send(newPerson)
      .expect(201);

    expect(response.body).toEqual({
      Id: 1,
      Name: 'Ahmet',
      Number: '12345',
    });
  });
});

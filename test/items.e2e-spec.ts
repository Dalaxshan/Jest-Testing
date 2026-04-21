import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from '../src/app.module';

describe('Items (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('POST /items', () => {
    return request(app.getHttpServer())
      .post('/items')
      .send({ name: 'Apple', description: 'A fruit', price: 1.5 })
      .expect(201)
      .expect((res) => {
        expect(res.body).toHaveProperty('id');
        expect(res.body.name).toBe('Apple');
      });
  });

  it('GET /items', () => {
    return request(app.getHttpServer()).get('/items').expect(200);
  });

  it('GET /items/:id', () => {
    return request(app.getHttpServer()).get('/items/1').expect(200);
  });

  it('PATCH /items/:id', () => {
    return request(app.getHttpServer())
      .patch('/items/1')
      .send({ name: 'Orange' })
      .expect(200)
      .expect((res) => expect(res.body.name).toBe('Orange'));
  });

  it('DELETE /items/:id', () => {
    return request(app.getHttpServer()).delete('/items/1').expect(200);
  });
});

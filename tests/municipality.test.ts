import request from 'supertest';
import app from '../app';
import prisma from '../src/lib/prisma';

describe('Municipality Routes', () => {
  let token: string;
  let governmentId: number;

  beforeAll(async () => {
    // Registrar e logar governo
    await request(app)
      .post('/governments/register')
      .send({
        name: 'Municipality Test Gov',
        email: 'mun@test.com',
        password: 'password123',
      });

    const loginResponse = await request(app)
      .post('/governments/login')
      .send({
        email: 'mun@test.com',
        password: 'password123',
      });

    token = loginResponse.body.data.token;
    governmentId = loginResponse.body.data.id;
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  describe('POST /municipalities', () => {
    it('should create a municipality', async () => {
      const response = await request(app)
        .post('/municipalities')
        .set('Authorization', `Bearer ${token}`)
        .send({
          name: 'Test Municipality',
        });

      expect(response.status).toBe(201);
      expect(response.body.success).toBe(true);
      expect(response.body.data.name).toBe('Test Municipality');
    });

    it('should return 400 for invalid JSON', async () => {
      const response = await request(app)
        .post('/municipalities')
        .set('Authorization', `Bearer ${token}`)
        .set('Content-Type', 'application/json')
        .send('{invalid json');

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe('Invalid JSON syntax');
    });

    it('should return 400 for missing required fields', async () => {
      const response = await request(app)
        .post('/municipalities')
        .set('Authorization', `Bearer ${token}`)
        .send({});

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });

    it('should return 400 for wrong data type', async () => {
      const response = await request(app)
        .post('/municipalities')
        .set('Authorization', `Bearer ${token}`)
        .send({
          name: 123,
        });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });

    it('should return 400 for wrong Content-Type', async () => {
      const response = await request(app)
        .post('/municipalities')
        .set('Authorization', `Bearer ${token}`)
        .set('Content-Type', 'text/plain')
        .send('{"name": "Test"}');

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe('Content-Type must be application/json');
    });

    it('should return 401 without token', async () => {
      const response = await request(app)
        .post('/municipalities')
        .send({
          name: 'Test Municipality',
        });

      expect(response.status).toBe(401);
      expect(response.body.success).toBe(false);
    });
  });

  describe('GET /municipalities', () => {
    it('should list municipalities', async () => {
      const response = await request(app)
        .get('/municipalities')
        .set('Authorization', `Bearer ${token}`);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(Array.isArray(response.body.data)).toBe(true);
    });
  });
});
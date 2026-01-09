import request from 'supertest';
import app from '../app';
import prisma from '../src/lib/prisma';

describe('Government Routes', () => {
  beforeAll(async () => {
    // Limpar banco de teste se necessário
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  describe('POST /governments/register', () => {
    it('should register a new government', async () => {
      const response = await request(app)
        .post('/governments/register')
        .send({
          name: 'Test Government',
          email: 'test@gov.com',
          password: 'password123',
        });

      expect(response.status).toBe(201);
      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveProperty('id');
      expect(response.body.data.email).toBe('test@gov.com');
    });

    it('should return 400 for invalid data', async () => {
      const response = await request(app)
        .post('/governments/register')
        .send({
          name: '',
          email: 'invalid-email',
          password: '123',
        });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });

    it('should return 400 for existing email', async () => {
      // Primeiro registro
      await request(app)
        .post('/governments/register')
        .send({
          name: 'Test Government 2',
          email: 'test2@gov.com',
          password: 'password123',
        });

      // Segundo registro com mesmo email
      const response = await request(app)
        .post('/governments/register')
        .send({
          name: 'Test Government 3',
          email: 'test2@gov.com',
          password: 'password123',
        });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });
  });

  describe('POST /governments/login', () => {
    beforeAll(async () => {
      // Registrar um governo para login
      await request(app)
        .post('/governments/register')
        .send({
          name: 'Login Test',
          email: 'login@test.com',
          password: 'password123',
        });
    });

    it('should login successfully', async () => {
      const response = await request(app)
        .post('/governments/login')
        .send({
          email: 'login@test.com',
          password: 'password123',
        });

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveProperty('token');
    });

    it('should return 401 for invalid credentials', async () => {
      const response = await request(app)
        .post('/governments/login')
        .send({
          email: 'login@test.com',
          password: 'wrongpassword',
        });

      expect(response.status).toBe(401);
      expect(response.body.success).toBe(false);
    });
  });
});
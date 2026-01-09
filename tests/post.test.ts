import request from 'supertest';
import app from '../app';
import prisma from '../src/lib/prisma';

describe('Post Routes', () => {
  let token: string;

  beforeAll(async () => {
    // Registrar e logar governo
    await request(app)
      .post('/governments/register')
      .send({
        name: 'Post Test Gov',
        email: 'post@test.com',
        password: 'password123',
      });

    const loginResponse = await request(app)
      .post('/governments/login')
      .send({
        email: 'post@test.com',
        password: 'password123',
      });

    token = loginResponse.body.data.token;
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  describe('GET /posts', () => {
    it('should list posts', async () => {
      const response = await request(app)
        .get('/posts')
        .set('Authorization', `Bearer ${token}`);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(Array.isArray(response.body.data)).toBe(true);
    });
  });

  describe('POST /posts/nova-postagem', () => {
    it('should create a post', async () => {
      const response = await request(app)
        .post('/posts/nova-postagem')
        .set('Authorization', `Bearer ${token}`)
        .send({
          title: 'Test Post',
          content: 'Test content',
        });

      expect(response.status).toBe(201);
      expect(response.body.success).toBe(true);
      expect(response.body.data.title).toBe('Test Post');
    });

    it('should return 400 for invalid JSON', async () => {
      const response = await request(app)
        .post('/posts/nova-postagem')
        .set('Authorization', `Bearer ${token}`)
        .set('Content-Type', 'application/json')
        .send('{invalid json');

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe('Invalid JSON syntax');
    });

    it('should return 400 for missing required fields', async () => {
      const response = await request(app)
        .post('/posts/nova-postagem')
        .set('Authorization', `Bearer ${token}`)
        .send({
          title: 'Test',
        });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });

    it('should return 400 for wrong data type', async () => {
      const response = await request(app)
        .post('/posts/nova-postagem')
        .set('Authorization', `Bearer ${token}`)
        .send({
          title: 123,
          content: 'Test',
        });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });

    it('should return 400 for wrong Content-Type', async () => {
      const response = await request(app)
        .post('/posts/nova-postagem')
        .set('Authorization', `Bearer ${token}`)
        .set('Content-Type', 'text/plain')
        .send('{"title": "Test", "content": "Test"}');

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe('Content-Type must be application/json');
    });

    it('should return 401 without token', async () => {
      const response = await request(app)
        .post('/posts/nova-postagem')
        .send({
          title: 'Test Post',
          content: 'Test content',
        });

      expect(response.status).toBe(401);
      expect(response.body.success).toBe(false);
    });
  });
});
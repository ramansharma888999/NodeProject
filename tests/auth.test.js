 
const request = require('supertest');
const app = require('../src/app');
const connectDB = require('../src/config/db');
const mongoose = require('mongoose');

const MONGO_URI = process.env.MONGO_URI_TEST || 'mongodb://localhost:27017/blog_app_test';

beforeAll(async () => {
  await connectDB(MONGO_URI);
  await mongoose.connection.db.dropDatabase();
});

afterAll(async () => {
  await mongoose.connection.close();
});

describe('Auth', () => {
  it('registers a user', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({ username: 'testuser', email: 't@test.com', password: 'password' });
    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty('token');
  });

  it('logs in', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: 't@test.com', password: 'password' });
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('token');
  });
});
 
const request = require('supertest');
const app = require('../src/app');
const mongoose = require('mongoose');
const connectDB = require('../src/config/db');
const MONGO_URI = process.env.MONGO_URI_TEST || 'mongodb://localhost:27017/blog_app_test';

let token;
let postId;

beforeAll(async () => {
  await connectDB(MONGO_URI);
  await mongoose.connection.db.dropDatabase();

  // create user & get token
  await request(app)
    .post('/api/auth/register')
    .send({ username: 'puser', email: 'p@test.com', password: 'password' });

  const res = await request(app)
    .post('/api/auth/login')
    .send({ email: 'p@test.com', password: 'password' });
  token = res.body.token;
});

afterAll(async () => {
  await mongoose.connection.close();
});

describe('Posts', () => {
  it('creates a post', async () => {
    const res = await request(app)
      .post('/api/posts')
      .set('Authorization', `Bearer ${token}`)
      .send({ title: 'Hello', content: 'World' });
    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty('_id');
    postId = res.body._id;
  });

  it('gets posts', async () => {
    const res = await request(app).get('/api/posts');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it('gets single post with comments', async () => {
    const res = await request(app).get(/api/posts/{postId});
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('post');
  });
});
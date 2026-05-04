const request = require('supertest');
const app = require('../../src/app');

jest.mock('../../src/models/postModel');

const model = require('../../src/models/postModel');

describe('Post API', () => {

  test('GET all posts', async () => {
    model.findAll.mockResolvedValue([{ id: 1 }]);

    const res = await request(app).get('/posts');
    expect(res.status).toBe(200);
  });

  test('GET post by id', async () => {
    model.findById.mockResolvedValue({ id: 1 });

    const res = await request(app).get('/posts/1');
    expect(res.status).toBe(200);
  });

  test('GET post 404', async () => {
    model.findById.mockResolvedValue(null);

    const res = await request(app).get('/posts/99');
    expect(res.status).toBe(404);
  });

  test('POST create', async () => {
    model.create.mockResolvedValue({ id: 1 });

    const res = await request(app)
      .post('/posts')
      .send({ title: 'Test' });

    expect(res.status).toBe(201);
  });

  test('PUT update', async () => {
    model.update.mockResolvedValue({ id: 1 });

    const res = await request(app)
      .put('/posts/1')
      .send({ title: 'Updated' });

    expect(res.status).toBe(200);
  });

  test('DELETE post', async () => {
    model.remove.mockResolvedValue();

    const res = await request(app)
      .delete('/posts/1');

    expect(res.status).toBe(204);
  });

  // добиваешь до 10+
});
const request = require('supertest');
const app = require('../server');

describe('Notes API', () => {
    it('should return all notes', async () => {
        const res = await request(app).get('/api/notes');
        expect(res.statusCode).toEqual(200);
        expect(Array.isArray(res.body)).toBeTruthy();
        expect(res.body.length).toBeGreaterThanOrEqual(1);
    });

    it('should add a new note', async () => {
        const res = await request(app)
            .post('/api/notes')
            .send({ text: 'Test Note via Jest' });
        
        expect(res.statusCode).toEqual(201);
        expect(res.body).toHaveProperty('id');
        expect(res.body.text).toEqual('Test Note via Jest');
    });

    it('should fail to add an empty note', async () => {
        const res = await request(app)
            .post('/api/notes')
            .send({});
        
        expect(res.statusCode).toEqual(400);
        expect(res.body).toHaveProperty('error');
    });
});

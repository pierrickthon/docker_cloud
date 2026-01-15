const request = require('supertest');
const app = require('../app'); 

describe('Test de l\'endpoint /health', () => {
  test('devrait retourner un status 200 et un message de santé', async () => {
    const response = await request(app).get('/health');
    expect(response.statusCode).toBe(200);
    expect(response.body).toEqual({
      status: 'ok',
      message: 'Application fonctionnelle !'
    });
  });
});
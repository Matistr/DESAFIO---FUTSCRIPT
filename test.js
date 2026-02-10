const request = require('supertest');
const app = require('./index');

let token;

describe('Futscript API Tests', () => {
  
  // Test 1: GET /equipos retorna un Array con status code 200
  describe('GET /api/equipos', () => {
    test('Debe obtener un Array y un status code 200', async () => {
      const response = await request(app)
        .get('/api/equipos')
        .expect(200);
      
      expect(Array.isArray(response.body)).toBe(true);
    });
  });

  // Test 2: POST /login con credenciales correctas retorna un Object
  describe('POST /api/login', () => {
    test('Al enviar credenciales correctas debe obtener un Object', async () => {
      const response = await request(app)
        .post('/api/login')
        .send({
          username: 'admin',
          password: '1234'
        })
        .expect(200);
      
      expect(typeof response.body).toBe('object');
      expect(response.body.token).toBeDefined();
      token = response.body.token;
    });

    // Test 3: POST /login con credenciales incorrectas retorna status code 401
    test('Al enviar credenciales incorrectas debe obtener un status code 401', async () => {
      const response = await request(app)
        .post('/api/login')
        .send({
          username: 'admin',
          password: 'incorrecta'
        })
        .expect(401);
      
      expect(response.body.error).toBeDefined();
    });
  });

  // Test 4: POST /equipos/:teamID/jugadores con token válido retorna status code 201
  describe('POST /api/equipos/:teamID/jugadores', () => {
    test('Al enviar un nuevo jugador con token válido debe obtener un status code 201', async () => {
      const response = await request(app)
        .post('/api/equipos/1/jugadores')
        .set('Authorization', `Bearer ${token}`)
        .send({
          name: 'Cristiano Ronaldo',
          position: 1
        })
        .expect(201);
      
      expect(response.body).toBeDefined();
    });
  });
});

const request = require('supertest');
const app = require('./index');
const { getTeams, addTeam } = require('./db/consultas');

let token;
let validTeamID;

// Configurar ambiente de test
process.env.NODE_ENV = 'test';

describe('Futscript API Tests', () => {
  
  // Antes de ejecutar los tests, crear un equipo para las pruebas
  beforeAll(async () => {
    try {
      const equipos = await getTeams();
      if (equipos.length > 0) {
        validTeamID = equipos[0].id;
      } else {
        await addTeam({ name: 'Equipo Test' });
        const equiposActualizados = await getTeams();
        validTeamID = equiposActualizados[0].id;
      }
    } catch (error) {
      console.error('Error en beforeAll:', error);
    }
  });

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
        .post(`/api/equipos/${validTeamID}/jugadores`)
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
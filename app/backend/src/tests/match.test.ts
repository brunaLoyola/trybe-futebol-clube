import * as sinon from 'sinon';
import * as chai from 'chai';
// @ts-ignore
import chaiHttp = require('chai-http');
import { app } from '../app';
import SequelizeMatch from '../database/models/SequelizeMatch';
import JWT from '../utils/JWT';
import { allMatches } from './mocks/matchMock';

chai.use(chaiHttp);
const { expect } = chai;

// Conjunto de testes para as rotas relacionadas a partidas (Matches)
describe('Testes das Rotas de Partidas (Matches)', () => {
  // Restaurar as alterações feitas pelos stubs após cada teste
  afterEach(sinon.restore);

  // Teste para verificar a obtenção de todas as partidas (findAll)
  it('Deve obter todas as partidas', async () => {
    sinon.stub(SequelizeMatch, "findAll").resolves(allMatches as any);
    const { status, body } = await chai.request(app).get('/matches')

    expect(status).to.equal(200);
    expect(body).to.deep.equal(allMatches);
  });

  // Teste para verificar a obtenção de todas as partidas com a consulta ?inProgress=true
  it('Deve obter todas as partidas com a consulta ?inProgress=true', async () => {
    sinon.stub(SequelizeMatch, "findAll").resolves(allMatches as any);
    const { status, body } = await chai.request(app).get('/matches?inProgress=true')

    expect(status).to.equal(200);
    expect(body).to.deep.equal(allMatches);
  });

  // Teste para verificar a obtenção de todas as partidas com a consulta ?inProgress=false
  it('Deve obter todas as partidas com a consulta ?inProgress=false', async () => {
    sinon.stub(SequelizeMatch, "findAll").resolves(allMatches as any);
    const { status, body } = await chai.request(app).get('/matches?inProgress=false')

    expect(status).to.equal(200);
    expect(body).to.deep.equal(allMatches);
  });

  // Teste para verificar o término de uma partida (finish)
  it('Deve finalizar uma partida', async () => {
    sinon.stub(JWT, 'verify').returns({ role: '' });
    sinon.stub(SequelizeMatch, "update").resolves([1]);
    const { status, body } = await chai.request(app)
      .patch('/matches/1/finish')
      .set('authorization', 'token')

    expect(status).to.equal(200);
    expect(body).to.deep.equal({
      "message": "Partida finalizada"
    });
  });

  // Teste para verificar a atualização de uma partida (update)
  it('Deve atualizar uma partida', async () => {
    sinon.stub(JWT, 'verify').returns({ role: '' });
    sinon.stub(SequelizeMatch, "update").resolves([1]);
    const { status, body } = await chai.request(app)
      .patch('/matches/1')
      .set('authorization', 'token')

    expect(status).to.equal(200);
    expect(body).to.deep.equal({
      "message": "Partida atualizada"
    });
  });

  // Teste para verificar a criação de uma nova partida (post)
  it('Deve criar uma nova partida', async () => {
    sinon.stub(JWT, 'verify').returns({ role: '' });
    sinon.stub(SequelizeMatch, 'findByPk').resolves(true as any);
    sinon.stub(SequelizeMatch, "create").resolves({
      "id": 1,
      "homeTeamId": 16,
      "homeTeamGoals": 2,
      "awayTeamId": 8,
      "awayTeamGoals": 2,
      "inProgress": true
    } as any);
    const { status, body } = await chai.request(app)
      .post('/matches')
      .set('authorization', 'token')
      .send({
        "homeTeamId": 16,
        "homeTeamGoals": 2,
        "awayTeamId": 8,
        "awayTeamGoals": 2,
      })

    expect(status).to.equal(201);
    expect(body).to.deep.equal({
      "id": 1,
      "homeTeamId": 16,
      "homeTeamGoals": 2,
      "awayTeamId": 8,
      "awayTeamGoals": 2,
      "inProgress": true
    });
  });
});

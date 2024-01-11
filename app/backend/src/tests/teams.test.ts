import * as sinon from 'sinon';
import * as chai from 'chai';
// @ts-ignore
import chaiHttp = require('chai-http');
import { app } from '../app';
import SequelizeTeam from '../database/models/SequelizeTeams';
import { allTeams, idTeam } from './mocks/teamsMocks';

chai.use(chaiHttp);
const { expect } = chai;

// Conjunto de testes para as rotas relacionadas a equipes (Teams)
describe('Testes das Rotas de Equipes (Teams)', () => {
  // Restaurar as alterações feitas pelos stubs após cada teste
  afterEach(sinon.restore);

  // Teste para verificar a obtenção de todas as equipes (findAll)
  it('Deve obter todas as equipes', async () => {
    sinon.stub(SequelizeTeam, "findAll").resolves(allTeams as any);
    const { status, body } = await chai.request(app).get('/teams')

    expect(status).to.equal(200);
    expect(body).to.deep.equal(allTeams);
  });

  // Teste para verificar a obtenção de uma equipe por ID (findByPk)
  it('Deve obter uma equipe por ID', async () => {
    sinon.stub(SequelizeTeam, "findByPk").resolves(idTeam as any);
    const { status, body } = await chai.request(app).get(`/teams/${idTeam.id}`)

    expect(status).to.equal(200);
    expect(body).to.deep.equal(idTeam);
  });

  // Teste para verificar o tratamento adequado quando uma equipe não é encontrada por ID (NOT_FOUND)
  it('Deve retornar NOT_FOUND ao obter uma equipe por ID que não existe', async () => {
    sinon.stub(SequelizeTeam, "findByPk").resolves(null);
    const { status, body } = await chai.request(app).get(`/teams/50`)

    expect(status).to.equal(404);
    expect(body).to.deep.equal({ message: `Equipe 50 não encontrada` });
  });
});

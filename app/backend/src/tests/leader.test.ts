import * as sinon from 'sinon';
import * as chai from 'chai';
// @ts-ignore
import chaiHttp = require('chai-http');

import { app } from '../app';

import SequelizeMatch from '../database/models/SequelizeMatch';
import SequelizeTeam from '../database/models/SequelizeTeams';
import { leaderboard, matchModel, teamModel } from './mocks/leaderMock';

chai.use(chaiHttp);

const { expect } = chai;

describe('Testes para /leaderboard', () => {
  // Restaura o ambiente de testes após cada teste
  afterEach(sinon.restore);

  // Teste para a rota principal que deve retornar dados do leaderboard
  it('Deve retornar dados do leaderboard', async () => {
    sinon.stub(SequelizeTeam, 'findAll').resolves(teamModel as any)
    sinon.stub(SequelizeMatch, 'findAll').resolves(matchModel as any)
    const { status, body } = await chai.request(app).get('/leaderboard')
    expect(status).to.equal(200);
    expect(body).to.deep.equal(leaderboard);
  })

  // Teste para a rota /home que deve retornar dados do leaderboard para partidas em casa
  it('Deve retornar dados do leaderboard para partidas em casa', async () => {
    sinon.stub(SequelizeTeam, 'findAll').resolves(teamModel as any)
    sinon.stub(SequelizeMatch, 'findAll').resolves(matchModel as any)
    const { status, body } = await chai.request(app).get('/leaderboard/home')

    expect(status).to.equal(200);
    expect(body).to.deep.equal(leaderboard);
  })

  // Teste para a rota /away que deve retornar dados do leaderboard para partidas fora de casa
  it('Deve retornar dados do leaderboard para partidas fora de casa', async () => {
    sinon.stub(SequelizeTeam, 'findAll').resolves(teamModel as any)
    sinon.stub(SequelizeMatch, 'findAll').resolves(matchModel as any)
    const { status, body } = await chai.request(app).get('/leaderboard/away')

    expect(status).to.equal(200);
    expect(body).to.deep.equal(leaderboard);
  })
})

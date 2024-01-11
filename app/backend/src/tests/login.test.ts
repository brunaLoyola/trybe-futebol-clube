import * as sinon from 'sinon';
import * as chai from 'chai';
// @ts-ignore
import chaiHttp = require('chai-http');

import { app } from '../app';

import SequelizeUser from '../database/models/SequelizeUser';
import { validUserInput, validUserModelReturn, wrongUserEmail, wrongUserEmailFormat } from './mocks/userMock';

chai.use(chaiHttp);

const { expect } = chai;

describe('Testes de Autenticação (Login)', () => {
  // Limpar as alterações feitas pelos stubs após cada teste
  afterEach(sinon.restore);

  // Teste para verificar se o login é impedido quando não são fornecidos e-mail e senha
  it('Deve impedir o login sem e-mail e senha', async () => {
    sinon.stub(SequelizeUser, "findOne").resolves(null);
    const { status, body } = await chai.request(app)
      .post('/login')
      .send({})

    expect(status).to.equal(400);
    expect(body).to.deep.equal({ message: 'Todos os campos devem ser preenchidos' });
  });

  // Teste para verificar se o login é impedido com um formato de e-mail incorreto
  it('Deve impedir o login com formato de e-mail incorreto', async () => {
    sinon.stub(SequelizeUser, "findOne").resolves(null);
    const { status, body } = await chai.request(app)
      .post('/login')
      .send(wrongUserEmailFormat)

    expect(status).to.equal(401);
    expect(body).to.deep.equal({ message: 'E-mail ou senha inválidos' });
  });

  // Teste para verificar se o login é impedido com um e-mail incorreto
  it('Deve impedir o login com e-mail incorreto', async () => {
    sinon.stub(SequelizeUser, "findOne").resolves(null);
    const { status, body } = await chai.request(app)
      .post('/login')
      .send(wrongUserEmail)

    expect(status).to.equal(401);
    expect(body).to.deep.equal({ message: 'E-mail ou senha inválidos' });
  });

  // Teste para verificar se é retornado um token ao inserir e-mail e senha corretos
  it('Deve retornar um token ao inserir e-mail e senha corretos', async () => {
    sinon.stub(SequelizeUser, "findOne").resolves(validUserModelReturn as any);

    const { status, body } = await chai.request(app)
      .post('/login')
      .send(validUserInput)

    expect(status).to.equal(200);
    expect(body).to.haveOwnProperty('token');
  });
});

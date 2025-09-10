const { retornarUsuarios, adicionarNovoUsuario} = require('../src/gerenciarUsuarios');
const { expect} = require('chai');

describe('Testar as funções de gestão de Usuarios', function () {
    it('Validar que posso adicionar um novo nome de usuario na lista', function () {
        //1.Adicionar um novo nome na lista de usuários
        adicionarNovoUsuario({
            nome: 'Maria',
            email: 'maria.12@gmail.com'
        });
        //2. Retornar a lista de usuarios na caixa lista de usuários
        const listaDeUsuarios = retornarUsuarios();
        //3. Comparar se o novo nome está no fim da lista de usuários        
        // expect(listaDeUsuarios.at(-1).nome).to.equal('Maria');
        //expect(listaDeUsuarios.at(-1).email).to.equal('maria.12@gmail.com');
        expect(listaDeUsuarios.at(-1)).to.eql({
            nome: 'Maria',
            email: 'maria.12@gmail.com'
        });
    }); 
});
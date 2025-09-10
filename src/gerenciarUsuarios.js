const usuarios = [
    { 
        nome: 'Matheus',
        email: 'matheus.12@gmail.com'
     },

     { 
        nome: 'Marcos',
        email: 'marcos.12@gmail.com'
     },

     { 
        nome: 'Lucas',
        email: 'lucas.12@gmail.com'
     },

     { 
        nome: 'João',
        email: 'joao.23@gmail.com'
     }
];

function retornarUsuarios() {
    return usuarios;
}

function  adicionarNovoUsuario(usuario) {
    usuarios.push(usuario);
}

module.exports = {
    retornarUsuarios,
    adicionarNovoUsuario
}


const { get } = require('http')
const fetch = require('node-fetch')

class Carros{
    constructor(marca, modelo, categoria, ano, quilometragem,valor) {
        this.marca = marca
        this.modelo = modelo
        this.categoria = categoria
        this.ano = ano
        this.quilometragem = quilometragem
        this.valor = valor
    }
}

const mobi = new Carros('fiat', 'mobi', 'esportivo', 2025, 2839, 30000)

// put 

async function putData(id, newData) {
    const url = (`https://apigenerator.dronahq.com/api/LZlbGsxx/carro/${id}`)
    
    const response = await fetch(url, {
        method: 'PUT',
        headers: {
        'Content-Type': 'application/json'
        },
        body:JSON.stringify(newData)
    }) 

    const data = await response.json()
    return data
}

const corola = new Carros ('toyta', 'corola', 'casual', 2035, 2539, 32200)


let corolaNovo =  putData(10, corola)


// get

function Get(){
    return fetch('https://apigenerator.dronahq.com/api/LZlbGsxx/carro')
    .then((response) => response.json())
    .then((data) => console.log(data))
}

Get().then(() =>{
    console.log("LISTAGEM DE TODOS OS OBJETOS CONCLUIDA")
})

// get por id

async function getById(id) {
    // A URL é construída com o ID para buscar um item específico
    const url = `https://apigenerator.dronahq.com/api/LZlbGsxx/carro/${id}`;

    console.log(`Buscando dados do carro com ID: ${id}...`);

    try {
        const response = await fetch(url);

        // Se a resposta não for 'ok' (ex: status 404 Not Found), lança um erro
        if (!response.ok) {
            throw new Error(`Não foi possível encontrar o carro. Status: ${response.status}`);
        }

        const data = await response.json();
        console.log('Carro encontrado:', data);
        return data;
    } catch (error) {
        console.error("Ocorreu um erro na busca:", error.message);
    }
}

getById(8).then(() => {
    console.log("busca por id concluida!!")
})


// post = adicionar objetos
async function postData(url = 'https://apigenerator.dronahq.com/api/LZlbGsxx/carro', data={}) {
    const response = await fetch(url, {
        method: 'POST',
        mode: 'cors',
        cache: 'no-cache',
        credentials: 'same-origin', 
        headers: {
            'Content-Type': 'application/json'
        },
        redirect: 'follow',
        referrerPolicy: 'no-referrer',
        body: JSON.stringify(data)
    })
    return response.json()
}

postData('https://apigenerator.dronahq.com/api/LZlbGsxx/carro',mobi )
.then((data) => {
    console.log(data)
})




// delete  = deletar objetos inteiros

async function deleteData(id) {
    // A URL agora inclui o ID no final para especificar qual carro deletar
    const url = `https://apigenerator.dronahq.com/api/LZlbGsxx/carro/${id}`;

    console.log(`Tentando deletar o carro com ID: ${id}...`);

    const response = await fetch(url, {
        method: 'DELETE' // O método é a única coisa que muda aqui
    });

   
    if (response.ok) {
        console.log(`Carro com ID: ${id} deletado com sucesso!`);
    } else {
        console.error(`Falha ao deletar o carro. Status: ${response.status}`);
    }
    
    return response;
}

deleteData(4).then(() => {
    console.log("Operação de deletar foi concluída e o script pode terminar.");
});

class Pessoa{
    #nome;

    constructor(nome){
        this.#nome = nome
    }

    get nome(){
        return this.#nome
    }

    set nome(valor){
        if(valor.length >= 2) this.#nome = valor;
    }

}

let pessoa = new Produto("pedro");
console.log(pessoa.nome);
pessoa.nome = "igor";
console.log(pessoa.nome);
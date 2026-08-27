import React, { useState } from 'react';
import './Formulario.css';
import CampoTexto from '../CampoTexto/CampoTexto';
import ListaSuspensa from '../ListaSuspensa/ListaSuspensa';
import CondicaoRadio from '../CondicaoRadio/CondicaoRadio';
import Botao from '../Botao/Botao';

const Formulario = (props) => {
    const [secao, setSecao] = useState('Computadores');
    const [marca, setMarca] = useState('HP');
    const [nome, setNome] = useState('');
    const [preco, setPreco] = useState('');
    const [condicao, setCondicao] = useState('Novo'); 

    const aoSalvar = (evento) => {
        evento.preventDefault();
        props.aoProdutoCadastrado({
            secao: secao,
            marca: marca,
            nome: nome,
            preco: preco,
            condicao: condicao
        });
        setNome('');
        setPreco('');
        setSecao('Computadores');
        setMarca('HP');
        setCondicao('Novo');
    };

    return (
        <section className="formulario">
            <form onSubmit={aoSalvar}>
                <h2>Dados do Produto:</h2>
                <ListaSuspensa label="Seção" itens={props.secoes} valor={secao} aoAlterado={valor => setSecao(valor)} />
                <ListaSuspensa label="Marca" itens={props.marcas} valor={marca} aoAlterado={valor => setMarca(valor)} />
                <CampoTexto label="Nome" placeholder="Digite o nome do produto" valor={nome} aoAlterado={valor => setNome(valor)} />
                <CampoTexto label="Preço" placeholder="Digite o preço" valor={preco} aoAlterado={valor => setPreco(valor)} />
                
                {/* Utilizando o componente CondicaoRadio atualizado */}
                <CondicaoRadio valor={condicao} aoAlterado={valor => setCondicao(valor)} />
                
                <Botao>INSERIR PRODUTO</Botao>
            </form>
        </section>
    );
};

export default Formulario;
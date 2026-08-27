import React from 'react';
import './SecaoArea.css';
import Produto from '../ProdutoDeInformatica/ProdutoDeInformatica';

const Area = (props) => {
    const corDeFundo = { backgroundColor: props.corSecundaria };
    const corSublinhado = { borderColor: props.corPrimaria };

    return (
        (props.produtos.length > 0) ? 
        <section className="area" style={corDeFundo}>
            <h3 style={corSublinhado}>{props.nome}</h3>
            <div className="professores">
                {props.produtos.map(prod => 
                    <Produto 
                        key={prod.nome} 
                        nome={prod.nome} 
                        preco={prod.preco} 
                        condicao={prod.condicao} 
                        marca={prod.marca} 
                    />
                )}
            </div>
        </section>
        : ''
    );
};

export default Area;
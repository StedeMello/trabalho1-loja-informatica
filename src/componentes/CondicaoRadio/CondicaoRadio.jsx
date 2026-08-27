import React from 'react';
import './CondicaoRadio.css';

const CondicaoRadio = (props) => {
    const aoSelecionar = (evento) => {
        props.aoAlterado(evento.target.value);
    };

    return (
        <div className="condicao-radio">
            <label>
                <input 
                    type="radio" 
                    value="Novo" 
                    checked={props.valor === 'Novo'} 
                    onChange={aoSelecionar} 
                />
                Novo
            </label>
            <label>
                <input 
                    type="radio" 
                    value="Usado" 
                    checked={props.valor === 'Usado'} 
                    onChange={aoSelecionar} 
                />
                Usado
            </label>
        </div>
    );
};

export default CondicaoRadio;
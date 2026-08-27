import React from 'react';
import './ProdutoDeInformatica.css';

const ProdutoDeInformatica = ({ nome, preco, condicao, marca }) => {
   let imagemMarca;
        if (marca === 'HP') imagemMarca = 'https://upload.wikimedia.org/wikipedia/commons/a/ad/HP_logo_2012.svg';
        else if (marca === 'Dell') imagemMarca = 'https://upload.wikimedia.org/wikipedia/commons/1/18/Dell_logo_2016.svg';
        else if (marca === 'Positivo') imagemMarca = 'https://images.seeklogo.com/logo-png/33/1/positivo-logo-png_seeklogo-333511.png';
        else if (marca === 'Asus') imagemMarca = 'https://upload.wikimedia.org/wikipedia/commons/2/2e/ASUS_Logo.svg';
        else if (marca === 'Genérico') imagemMarca = 'https://cdn-icons-png.flaticon.com/512/679/679922.png';
        else imagemMarca = 'https://cdn-icons-png.flaticon.com/512/103/103085.png';
    return (
        <div className="colaborador">
            <div className="cabecalho">
                <img src={imagemMarca} alt={marca} />
            </div>
            <div className="rodape">
                <h4>{nome}</h4>
                <h5>R$ {preco}</h5>
                <h5 style={{ color: condicao === 'Novo' ? 'green' : 'red' }}>{condicao}</h5>
            </div>
        </div>
    );
};

export default ProdutoDeInformatica;
import { useState } from 'react';
import './App.css';
import Formulario from './componentes/Formulario/Formulario';
import Area from './componentes/SecaoArea/SecaoArea';

function App() {
  const [produtos, setProdutos] = useState([]);

  const secoes = [
    { nome: 'Computadores', corPrimaria: '#57c278', corSecundaria: '#d9f7e9' },
    { nome: 'Acessórios', corPrimaria: '#82cffa', corSecundaria: '#e8f8ff' },
    { nome: 'Impressoras', corPrimaria: '#a6d157', corSecundaria: '#f0f8e2' },
    { nome: 'Games', corPrimaria: '#e06b69', corSecundaria: '#fde7e8' },
    { nome: 'Gadgets', corPrimaria: '#db6ebf', corSecundaria: '#fae9f5' }
  ];

  const marcas = ['HP', 'Dell', 'Positivo', 'Asus', 'Genérico'];

  const adicionaProduto = (produto) => {
    const novaListaProdutos = produtos.slice();
    novaListaProdutos.push(produto);
    setProdutos(novaListaProdutos);
  };

  return (
    <div>
      <Formulario 
        secoes={secoes.map(secao => secao.nome)} 
        marcas={marcas} 
        aoProdutoCadastrado={prod => adicionaProduto(prod)} 
      />
      
      {secoes.map(secao => (
        <Area 
          key={secao.nome}
          nome={secao.nome}
          corPrimaria={secao.corPrimaria}
          corSecundaria={secao.corSecundaria}
          produtos={produtos.filter(prod => prod.secao === secao.nome)}
        />
      ))}
    </div>
  );
}

export default App;
import React, { useState } from 'react';
import './App.css';

function App() {
  // Hook useState para gerenciar o estado do contador
  // count é a variável de estado, setCount é a função para atualizá-la
  // 0 é o valor inicial do contador
  const [count, setCount] = useState(0);

  // Função para incrementar o contador
  const incrementar = () => {
    setCount(count + 1);
  };

  // Função para decrementar o contador
  const decrementar = () => {
    setCount(count - 1);
  };

  // Função para resetar o contador para zero
  const resetar = () => {
    setCount(0);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Contador em React</h1>
        <div className="contador-container">
          <h2>Valor atual: <span className="contador-valor">{count}</span></h2>
          
          <div className="botoes-container">
            <button 
              className="botao botao-decrementar" 
              onClick={decrementar}
            >
              - Decrementar
            </button>
            
            <button 
              className="botao botao-incrementar" 
              onClick={incrementar}
            >
              + Incrementar
            </button>
          </div>
          
          <button 
            className="botao botao-resetar" 
            onClick={resetar}
          >
            Resetar
          </button>
        </div>
        
        <div className="explicacao">
          <h3>Como funciona:</h3>
          <p>
            Este contador usa o hook <code>useState</code> do React para gerenciar o estado.
            O estado permite que o componente "lembre" do valor atual e se atualize
            automaticamente quando o valor muda.
          </p>
          <p>
            <strong>useState</strong> retorna um array com dois elementos:
          </p>
          <ul>
            <li><code>count</code>: a variável de estado atual</li>
            <li><code>setCount</code>: função para atualizar o estado</li>
          </ul>
        </div>
      </header>
    </div>
  );
}

export default App;

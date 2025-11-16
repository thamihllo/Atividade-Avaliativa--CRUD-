import React, { useState } from 'react';

export default function Button({ valor }) {
  const [texto, setTexto] = useState(valor);

  function handleClick() {
    setTexto("Você clicou!");
  }

  return (
    <button
      onClick={handleClick}
      className="w-full px-4 py-2 bg-blue-600 text-white text-base rounded-md cursor-pointer hover:bg-blue-800 transition-colors"
    >
      {texto}
    </button>
  );
}




// criar duas telas cadastro de PF E PJ 
// COLOCAR TODOS OS CAMPOS PREVISTOS NOS OBJETOS PF E PJ (EM CADA TELA)
//EX: NOME, EMAIL,CPF OU CNPJ 
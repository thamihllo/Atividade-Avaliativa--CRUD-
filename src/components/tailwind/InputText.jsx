import React, { useState } from 'react';

export default function InputText({ placeholder }) {
  const [valor, setValor] = useState("");
  const [erro, setErro] = useState(false);

  function handleChange(e) {
    const novoValor = e.target.value;
    setValor(novoValor);
    setErro(novoValor.trim() === "");
  }

  return (
    <div className="flex flex-col mb-3">
      <input
        type="text"
        placeholder={placeholder}
        value={valor}
        onChange={handleChange}
        className="w-full px-3 py-2 text-sm border border-blue-200 rounded-md focus:border-blue-300 focus:ring-1 focus:ring-blue-300 bg-transparent outline-none"
      />
      {erro && (
        <p className="text-sm text-cyan-950 mt-1">
          ⚠️ O campo não pode ficar vazio.
        </p>
      )}
    </div>
  );
}
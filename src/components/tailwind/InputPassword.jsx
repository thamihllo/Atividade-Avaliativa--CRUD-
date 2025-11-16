import React, { useState } from 'react';

export default function InputPassword({ placeholder }) {
  const [Telefone, setTelefone] = useState("");

  return (
    <div className="flex flex-col mb-3">
      <input
        type=""
        placeholder={placeholder}
        value={Telefone}
        onChange={(e) => setTelefone(e.target.value)}
        className="w-full px-3 py-2 text-sm border border-blue-100 rounded-md focus:border-blue-200 focus:ring-1 focus:ring-blue-300 bg-transparent outline-none"
      />
      {Telefone!== "" && (
        <p className="text-sm text-cyan-950 italic mt-1">
          
        </p>
      )}
    </div>
  );
}
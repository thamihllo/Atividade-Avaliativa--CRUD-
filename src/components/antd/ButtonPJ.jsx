// src/components/Button.jsx
import React, { useState } from "react";
import { Button as AntButton, message } from "antd";

export default function ButtonPJ({ valor }) {
  const [texto, setTexto] = useState(valor);

  const handleClick = () => {
    setTexto("Você clicou!");
    message.success("Cadastro Enviado");
  };

  return (
    <AntButton
      type="primary"
      block
      size="large"
      onClick={handleClick}
    >
      {texto}
    </AntButton>
  );
}
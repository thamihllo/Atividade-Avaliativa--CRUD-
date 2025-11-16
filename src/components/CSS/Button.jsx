import "./Button.css";
import React, { useState } from 'react';


export default function Button({ valor }) {
  const [texto, setTexto] = useState(valor);

  function handleClick() {
    setTexto("Você clicou!");
  }

  return (
    <button  className="btn" onClick={handleClick}>
      {texto}
    </button>
  );
}











//import Labelln from './components/state/Labelln.jsx'
//import Label from './components/state/Label.jsx'
//import InputText from './components/state/InputText.jsx'
//import InputPassword from './components/state/InputPassword.jsx'
//import Button from './components/state/Button.jsx'
import React from 'react';
import { Link } from 'react-router-dom';

import LabelPF from './LabelPF.jsx';
import LabelTitlePF from './LabelTitlePF.jsx';
import ButtonPF from './ButtonPF.jsx';
import InputTextPF from './InputTextPF.jsx';
import InputPF from './InputPF.jsx';

function CadastroPF() {
  return (
    <div className="flex justify-center items-center h-screen w-screen bg-cyan-50">
      <form className="bg-white p-8 rounded-lg shadow-md w-80">
        <LabelTitlePF texto="Cadastro de Pessoa Física" />

        <div className="mb-4 flex flex-col">
          <LabelPF texto="Nome:" />
          <InputTextPF placeholder="Nome Completo" />
        </div>

        <div className="mb-4 flex flex-col">
          <LabelPF texto="Email:" />
          <InputTextPF placeholder="teste@gmail.com" />
        </div>

        <div className="mb-4 flex flex-col">
          <LabelPF texto="CPF:" />
          <InputTextPF placeholder="ex: 000.000.000-00" />
        </div>

        <div className="mb-4 flex flex-col">
          <LabelPF texto="Telefone:" />
          <InputPF placeholder="(XX) 9XXXX-XXXX" />
        </div>

        <div className="mb-4 flex flex-col">
          <LabelPF texto="CEP:" />
          <InputPF placeholder="XXXXX-XXX" />
        </div>
        
        <ButtonPF valor="Enviar" /> <br /> <br />
        <Link to="/Cadastro-pj"> Você é Pessoa Jurídica?</Link>
      </form>
    </div>
  );
}
export default CadastroPF;

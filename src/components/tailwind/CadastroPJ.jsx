import React from "react";
import { Link } from 'react-router-dom';

import LabelPJ from "./LabelPJ.jsx";
import LabelTitlePJ from "./LabelTitlePJ.jsx";
import ButtonPJ from "./ButtonPJ.jsx";
import InputTextPJ from "./InputTextPJ.jsx";
import InputPJ from "./InputPJ.jsx";

function CadastroPJ() {
  return (
    <div className="flex justify-center items-center h-screen w-screen bg-cyan-50">
      <form className="bg-white p-8 rounded-lg shadow-md w-80">
        <LabelTitlePJ texto="Cadastro de Pessoa Jurídica" />

        <div className="mb-4 flex flex-col">
          <LabelPJ texto="Razão Social:" />
          <InputTextPJ placeholder="Nome Registrado Oficialmente" />
        </div>

        <div className="mb-4 flex flex-col">
          <LabelPJ texto="Nome Fantasia:" />
          <InputTextPJ placeholder="Nome da marca"  />
        </div>

        <div className="mb-4 flex flex-col">
          <LabelPJ texto="CNPJ:" />
          <InputPJ placeholder="ex: XX.XXX.XXX/XXXX-XX" /> 
        </div> 

        <div className="mb-4 flex flex-col">
          <LabelPJ texto="Email:" />
          <InputTextPJ placeholder="teste@gmail.com" />
        </div>


        <div className="mb-4 flex flex-col">
          <LabelPJ texto="Telefone:" />
          <InputTextPJ placeholder="(XX) 9XXXX-XXXX" />
        </div>

        
        <div className="mb-4 flex flex-col">
          <LabelPJ texto="CEP:" />
          <InputTextPJ placeholder="XXXXX-XXX" />
        </div>
        
        


        <ButtonPJ valor="Cadastrar" />
        <Link to="/">Voltar para Login Pessoa Física</Link>
      </form>
    </div>
  );
}
export default CadastroPJ; 
// src/components/Login.jsx
import React from "react";
import { Card, Space } from "antd";
import LabelPF from "./LabelPF.jsx";
import LabelTitlePF from "./LabelTitlePF.jsx";
import ButtonPF from "./ButtonPF.jsx";
import InputPF from "./InputPF.jsx";
import InputTextPF from "./InputTextPF.jsx";




export default function CadastroPF() {
  return (
    <div
      style={{
        height: "100vh",
        width: "100vw",
        backgroundColor: "#f5f5f5",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Card
        style={{ width: 360 }}
        bordered
      >
        <LabelTitlePF texto="Cadastro de Pessoa Física" />
        <Space direction="vertical" style={{ width: "100%" }} size="middle">
          <div>
            <LabelPF texto="Nome:" />
            <InputTextPF placeholder="Nome Completo" />
          </div>
          <div>
            <LabelPF texto="Email:" />
            <InputTextPF placeholder="teste@gmail.com" />

            <LabelPF texto="CPF:" />
            <InputTextPF placeholder="ex:" />
          </div>
          
          <div>
          <div>
            <LabelPF texto="Telefone:" />
            <InputTextPF placeholder="(XX) 9XXXX-XXXX" />
          </div>
            
            <LabelPF texto="CEP:" />
            <InputPF placeholder="XXXXX-XXX" />
          </div>
          
          
          <ButtonPF valor="Cadastrar" />
          <Link to="/login-pj"> Você é Pessoa Jurídica?</Link>
        </Space>
      </Card>
    </div>
  );
}
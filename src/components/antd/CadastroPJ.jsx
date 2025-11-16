// src/components/Login.jsx
import React from "react";
import { Card, Space } from "antd";
import LabelPJ from "./LabelPJ.jsx";
import LabelTitlePJ from "./LabelTitlePJ.jsx";
import ButtonPJ from "./ButtonPJ.jsx";
import InputTextPJ from "./InputTextPJ.jsx";
import InputPJ from "./InputPJ.jsx";

export default function CadastroPJ() {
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
        <LabelTitlePJ texto="Cadastro de Pessoa Jurídica" />
        <Space direction="vertical" style={{ width: "100%" }} size="middle">
          <div>
            <LabelPJ texto="Razão Social:" />
            <InputTextPJ placeholder="Nome Registrado Oficialmente" />

            <LabelPJ texto= "Nome Fantasia:" />
            <InputPJ placeholder="Nome da Marca" />

          </div>
          <div>

            <LabelPJ texto= "CNPJ:" />
            <InputPJ placeholder="ex: XX.XXX.XXX/XXXX-XX" />

            <LabelPJ texto= "Email:" />
            <InputPJ placeholder="teste@gmail.com " />

            <LabelPJ texto= "Telefone:" />
            <InputPJ placeholder="(XX) 9XXXX-XXXX " />

          </div>
          <ButtonPJ valor="Cadastrar" />
        </Space>
      </Card>
    </div>
  );
}
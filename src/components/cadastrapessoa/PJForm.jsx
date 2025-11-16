import React from "react";
import { Form, Input, Select, DatePicker } from "antd";

export default function PJForm() {
  const estados = [
    "AC", "AL", "AP", "AM", "BA", "CE", "DF", "ES", "GO", "MA", "MT",
    "MS", "MG", "PA", "PB", "PR", "PE", "PI", "RJ", "RN", "RS", "RO",
    "RR", "SC", "SP", "SE", "TO"
  ];

  return (
    <>
      {/* Campo CNPJ (essencial para PJ) */}
      <Form.Item
        label="CNPJ"
        name="cnpj"
        rules={[{ required: true, message: "Informe o CNPJ!" }]}
      >
        <Input placeholder="Somente números" maxLength={14} />
      </Form.Item>

      {/* CAMPO: Data de Registro PRINCIPAL da Pessoa Jurídica */}
      <Form.Item label="Data de Registro" name="dataRegistro">
        <DatePicker 
          format="DD/MM/YYYY" 
          style={{ width: "100%" }} 
          placeholder="Selecione a data de abertura"
        />
      </Form.Item>

      <h3 style={{ marginTop: 20 }}>Dados da Inscrição Estadual (IE)</h3>

      {/* Campos Detalhados da IE */}
      <Form.Item
        label="Número da IE"
        name={["ie", "numero"]}
        rules={[{ required: false }]}
      >
        <Input placeholder="Informe o número da IE (se aplicável)" />
      </Form.Item>

      <Form.Item label="Estado da IE" name={["ie", "estado"]}>
        <Select
          placeholder="Selecione o estado"
          allowClear
          options={estados.map((uf) => ({ label: uf, value: uf }))}
        />
      </Form.Item>

      <Form.Item
        label="Data de Registro da IE"
        name={["ie", "dataRegistro"]}
      >
        <DatePicker
          style={{ width: "100%" }}
          format="DD/MM/YYYY" 
          allowClear
          placeholder="Selecione a data de registro da IE"
        />
      </Form.Item>
    </>
  );
}
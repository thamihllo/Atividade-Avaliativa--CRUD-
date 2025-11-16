import React from "react";
import { Form, Input, Row, Col, Select } from "antd";

const { Option } = Select;

const ufParaRegiao = {
    'AC': 'Norte', 'AM': 'Norte', 'AP': 'Norte', 'PA': 'Norte', 'RO': 'Norte', 'RR': 'Norte', 'TO': 'Norte',
    'AL': 'Nordeste', 'BA': 'Nordeste', 'CE': 'Nordeste', 'MA': 'Nordeste', 'PB': 'Nordeste', 'PE': 'Nordeste', 'PI': 'Nordeste', 'RN': 'Nordeste', 'SE': 'Nordeste',
    'DF': 'Centro-Oeste', 'GO': 'Centro-Oeste', 'MT': 'Centro-Oeste', 'MS': 'Centro-Oeste',
    'ES': 'Sudeste', 'MG': 'Sudeste', 'RJ': 'Sudeste', 'SP': 'Sudeste',
    'PR': 'Sul', 'SC': 'Sul', 'RS': 'Sul'
};

function EnderecoFormPF({ form }) {
    
    
   const buscarCep = async (e) => {
      const cep = e.target.value;
      const cepLimpo = cep.replace(/\D/g, ''); 

      if (cepLimpo.length !== 8) {
           
        return;
        }

     try {
        const response = await fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`);
        const data = await response.json();

        if (data.erro) {
             console.log("CEP não encontrado.");
             return;
            }

           
        const regiao = ufParaRegiao[data.uf] || '';

        form.setFieldsValue({
           endereco: {
           logradouro: data.logradouro,
           bairro: data.bairro,
           cidade: data.localidade,
           uf: data.uf,
           regiao: regiao 
           }
            });

     } catch (error) {
       console.error("Erro ao buscar CEP:", error);
        }
    };

    return (
        <>
     <Form.Item
      label="CEP"
      name={["endereco", "cep"]}
      rules={[{ required: true, message: "Informe o CEP!" }]}
     >
     <Input 
      placeholder="00000000" 
      maxLength={8}
      onBlur={buscarCep} 
     />
     </Form.Item>

     <Form.Item
      label="Logradouro"
      name={["endereco", "logradouro"]}
      rules={[{ required: true, message: "Informe o logradouro!" }]}
     >
     <Input placeholder="Rua / Avenida" />
     </Form.Item>

     <Form.Item
      label="Bairro"
      name={["endereco", "bairro"]}
      rules={[{ required: true, message: "Informe o bairro!" }]}
     >
     
     <Input placeholder="Bairro" />
     </Form.Item>

     <Row gutter={8}>
     <Col span={12}>
     <Form.Item
      label="Cidade"
      name={["endereco", "cidade"]}
      rules={[{ required: true, message: "Informe a cidade!" }]}
     >
     <Input placeholder="Cidade" />
     </Form.Item>
     </Col>
     <Col span={6}>
     <Form.Item
      label="UF"
      name={["endereco", "uf"]}
      rules={[{ required: true, message: "Informe a UF!" }]}
     >
     <Input placeholder="UF" maxLength={2} />
     </Form.Item>
     </Col>
     <Col span={6}>
     <Form.Item
      label="Região"
      name={["endereco", "regiao"]}
      rules={[{ required: true, message: "Selecione a região!" }]}
     >
     <Select placeholder="Selecione">
     <Option value="Norte">Norte</Option>
     <Option value="Nordeste">Nordeste</Option>
     <Option value="Centro-Oeste">Centro-Oeste</Option>
     <Option value="Sudeste">Sudeste</Option>
     <Option value="Sul">Sul</Option>
          </Select>
     </Form.Item>
  </Col>
</Row>
        </>
    );
}

export default EnderecoFormPF;
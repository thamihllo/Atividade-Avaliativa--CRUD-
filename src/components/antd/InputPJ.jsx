// src/components/InputPassword.jsx
import React, { useState } from "react";
import { Input, Typography } from "antd";

const { Text } = Typography;

export default function InputPJ({ placeholder }) {
  const [CNPJ, setCNPJ] = useState("");

  return (
    <div>
      <Input.PJ
        placeholder={placeholder}
        value={CNPJ}
        onChange={(e) => setCNPJ(e.target.value)}
        size="large"
      />
      {/*senha && (
        <Text type="secondary" italic style={{ display: "block", marginTop: 6 }}>
          Senha digitada: {senha}
        </Text>
      )*/}
    </div>
  );
}
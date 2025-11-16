// src/components/InputPF.jsx
import React, { useState } from "react";
import { Input, Typography } from "antd";

const { Text } = Typography;

export default function InputPF({ placeholder }) {
  const [CPF, setCPF] = useState("");

  return (
    <div>
      <Input.PF
        placeholder={placeholder}
        value={CPF}
        onChange={(e) => setCPF(e.target.value)}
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
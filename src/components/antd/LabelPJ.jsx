// src/components/Label.jsx
import React from "react";
import { Typography } from "antd";

const { Text } = Typography;

export default function LabelPJ({ texto }) {
  return (
    <Text strong style={{ fontSize: 16, color: "#333" }}>
      {texto}
    </Text>
  );
}
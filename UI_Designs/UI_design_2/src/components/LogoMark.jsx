import React from "react";
import BrandLogo from "../../../../logo/BrandLogo.jsx";

export default function LogoMark({ darkBg = false }) {
  return (
    <BrandLogo
      iconColor={darkBg ? "#F5F0E6" : "#14120F"}
      textColor="#A67C3D"
      taglineColor={darkBg ? "#F5F0E6" : "#14120F"}
      fontFamily="'Cormorant Garamond', Georgia, serif"
      size="sm"
    />
  );
}

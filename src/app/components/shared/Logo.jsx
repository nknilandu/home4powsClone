import Image from "next/image";
import React from "react";
import logo from "@/app/assets/logo.png";

const Logo = ({ height = 80, width = 80, size }) => {
  return (
    <div className="flex items-center">
      <Image
        src={logo}
        alt="Home4Paws logo"
        width={width}
        height={height}
      ></Image>
      <span className={`text-foreground -ml-3 text-${size}`}>Home</span>
      <span className={`text-accent text-${size}`}>4Paws</span>
    </div>
  );
};

export default Logo;

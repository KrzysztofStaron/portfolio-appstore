import React from "react";
import Image from "next/image";

interface AppIconProps {
  icon: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const AppIcon: React.FC<AppIconProps> = ({ icon, size = "md", className = "" }) => {
  // Check if the icon is an image path (starts with /)
  const isImageIcon = icon.startsWith("/");

  // Size configurations
  const sizeConfig = {
    sm: { container: "w-8 h-8", text: "text-sm" },
    md: { container: "w-12 h-12", text: "text-lg" },
    lg: { container: "w-16 h-16", text: "text-2xl" },
  };

  const config = sizeConfig[size];
  const baseClasses = `${config.container} rounded-xl flex items-center justify-center app-icon-shadow`;
  const defaultBgClasses = "bg-gradient-to-br from-primary to-primary/80";

  // Use custom className if provided, otherwise use default background
  const backgroundClasses = className.includes("bg-") ? className : `${defaultBgClasses} ${className}`;

  if (isImageIcon) {
    return (
      <div className={`${baseClasses} ${backgroundClasses}`}>
        <Image
          src={icon}
          alt="App icon"
          width={size === "sm" ? 32 : size === "md" ? 48 : 64}
          height={size === "sm" ? 32 : size === "md" ? 48 : 64}
          className="rounded-lg"
          style={{ objectFit: "cover" }}
        />
      </div>
    );
  }

  // For emoji icons
  return <div className={`${baseClasses} ${backgroundClasses} ${config.text}`}>{icon}</div>;
};

export default AppIcon;

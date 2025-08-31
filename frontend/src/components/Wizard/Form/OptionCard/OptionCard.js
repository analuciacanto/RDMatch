
import React from "react";

const OptionCard = React.memo(function OptionCard({
  children,
  selected = false,
  onClick,
  width = "w-30",
  height = "h-60",
  bgSelected = "bg-white/50",
  bgDefault = "bg-white/5",
  textSelected = "text-brandBlue",
  textDefault = "text-white",
  className = "",
  cardImage=null
}) {
  return (
    <div
      onClick={onClick}
      className={`cursor-pointer rounded-3xl flex flex-col overflow-hidden
        ${width} ${height} ${selected ? bgSelected : bgDefault} ${className}`}
    >
      {/* Imagem ocupa 50% da altura */}
      <div className="h-1/2 flex items-center justify-center mt-2">
        <img src={cardImage} className="h-full object-contain" alt="Icone" />
      </div>
      {/* Texto ocupa 50% da altura */}
      <div className="h-1/2 flex items-center justify-center p-2">
        <p className={`text-center font-medium ${selected ? textSelected : textDefault} text-md`}>
          {children}
        </p>
      </div>
    </div>
  );
});

export default OptionCard;

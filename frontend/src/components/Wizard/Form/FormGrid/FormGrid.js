import React from "react";
import formImage from "../../../../assets/images/form.svg";
import OptionCardGrid from '../OptionCardGrid/OptionCardGrid'; 

function FormGrid({ title, subtitle, options, selectedOptions = [], onOptionClick }) {
  return (
    <div className="w-full min-h-[700px] flex flex-col xl:flex-row gap-8">
      {/* Coluna de conteúdo (título + cards) */}
      <div className="flex-1 flex flex-col justify-start">
        {/* Título e Subtítulo */}
        <div className="flex-shrink-0 mb-6">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">{title}</h1>
          <h4 className="text-base md:text-lg text-white">{subtitle}</h4>
        </div>
        {/* Grid de OptionCards extraído para componente */}
        <OptionCardGrid
          options={options}
          selectedOptions={selectedOptions}
          onOptionClick={onOptionClick}
        />
      </div>
      {/* Coluna da imagem */}
      <div className="hidden xl:flex xl:basis-[35%] justify-center items-center " >
        <img
          src={formImage}
          alt="Marketing e funil de vendas"
          className="w-full max-w-[500px] h-auto object-contain"
        />
      </div>
    </div>
  );
}

export default FormGrid;

import React from 'react';
import homeImage from '../../../assets/images/home.svg'
import Button from '../../shared/Button';

function Home({ onStart }) {
  return (
    <div className="w-full min-h-[700px] flex flex-col xl:flex-row gap-8 px-6 sm:px-8 md:px-12 py-8 xl:py-0">

      {/* Coluna de conteúdo (título + descrição + botão) */}
      <div className='flex flex-col xl:basis-1/2 justify-center gap-8 sm:gap-12'>
        <h1 className='text-white text-3xl sm:text-4xl md:text-5xl xl:text-6xl leading-snug sm:leading-snug md:leading-snug'>
          Oie, você está no RD Match, o recomendador de Produtos da RD
        </h1>
        <p className='text-white text-sm sm:text-base md:text-lg xl:text-lg text-justify leading-relaxed'>
          Aqui você pode encontrar uma variedade de produtos da RD Station, cada um projetado para atender às necessidades específicas do seu negócio. De CRM a Marketing, de Conversas a Inteligência Artificial, temos uma solução para ajudar você a alcançar seus objetivos. Use o formulário abaixo para selecionar suas preferências e funcionalidades desejadas e receba recomendações personalizadas de produtos que melhor atendam às suas necessidades.
        </p>

        <Button onClick={onStart}>Começar</Button>
      </div>

      {/* Coluna da imagem - só aparece em xl */}
      <div className='hidden xl:flex xl:basis-1/2 justify-center items-center'>
        <img 
          src={homeImage} 
          loading="eager"
          alt="Imagem mulher preta andando de bicicleta contente" 
          className="w-full h-full max-w-[600px] object-contain"
        />
      </div>
     
    </div>
  );
}

export default Home;

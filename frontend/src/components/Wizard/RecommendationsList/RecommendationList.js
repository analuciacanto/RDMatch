import React from 'react';
import RecommendationsGrid from './RecommendationsGrid/RecommendationsGrid';
import Button from '../../shared/Button';

function RecommendationList({ recommendations, onBack }) {
  return (
    <div className="w-full px-4 sm:px-6 lg:px-12">
      <RecommendationsGrid
        products={recommendations}
        title="RECOMENDAÇÕES"
        subtitle="Parabéns! Com base nas suas escolhas, preparamos uma seleção exclusiva de recomendações só para você. Explore essas opções incríveis, descubra novas possibilidades e encontre exatamente o que combina com seu estilo e necessidades. Aproveite cada sugestão e deixe sua experiência ainda mais personalizada e divertida!"
      />

      {/* Botão de voltar para home */}
      <div className="mt-6 flex justify-center md:justify-start">
        <Button variant="secondary" onClick={onBack}>
          Voltar ao início
        </Button>
      </div>
    </div>
  );
}

export default RecommendationList;

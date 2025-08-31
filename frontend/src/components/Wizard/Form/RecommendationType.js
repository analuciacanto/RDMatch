
import StepGrid from './FormGrid/FormGrid';

function RecommendationType({ selectedRecommendationType, onRecommendationTypeChange }) {
  const recommendations = [
    { label: "Produto Único", value: "SingleProduct" },
    { label: "Múltiplos Produtos", value: "MultipleProducts" }
  ];

  return (
    <div>
      <StepGrid
        title="TIPO DE RECOMENDAÇÃO"
        subtitle="Selecione abaixo o tipo de recomendação que você considera mais importantes e que gostaria de encontrar nos produtos que utiliza. Essas escolhas nos ajudarão a recomendar as soluções mais alinhadas ao que você procura."
        options={recommendations.map(r => r.label)}
        selectedOptions={selectedRecommendationType ? [recommendations.find(r => r.value === selectedRecommendationType)?.label] : []}
        onOptionClick={label => {
          const selected = recommendations.find(r => r.label === label);
          if (selected) onRecommendationTypeChange(selected.value);
        }}
      />
    </div>
  );
}

export default RecommendationType;
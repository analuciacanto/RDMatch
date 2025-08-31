import StepGrid from './FormGrid/FormGrid';

function Features({ features, selectedFeatures = [], onFeatureChange }) {
  const handleFeatureChange = (feature) => {
    const updatedFeatures = selectedFeatures.includes(feature)
      ? selectedFeatures.filter((pref) => pref !== feature)
      : [...selectedFeatures, feature];
    onFeatureChange(updatedFeatures);
  };

  return (
    <div>
      <StepGrid
        title="FUNCIONALIDADES"
        subtitle="Selecione abaixo as funcionalidades que você considera mais importantes e que gostaria de encontrar nos produtos que utiliza. Essas escolhas nos ajudarão a recomendar as soluções mais alinhadas ao que você procura."
        options={features}
        selectedOptions={selectedFeatures}
        onOptionClick={handleFeatureChange}
      />
    </div>
  );
}

export default Features;

// Preferences.js
import StepGrid from './FormGrid/FormGrid';

function Preferences({ preferences, selectedPreferences = [], onPreferenceChange }) {
  const handlePreferenceChange = (preference) => {
    const updatedPreferences = selectedPreferences.includes(preference)
      ? selectedPreferences.filter((pref) => pref !== preference)
      : [...selectedPreferences, preference];
    onPreferenceChange(updatedPreferences);
  };

  return (
    <div>
      <StepGrid
        title="PREFERÊNCIAS"
        subtitle="Selecione abaixo as preferências que você considera mais importantes e que gostaria de encontrar nos produtos que utiliza. Essas escolhas nos ajudarão a recomendar as soluções mais alinhadas ao que você procura."
        options={preferences}
        selectedOptions={selectedPreferences}
        onOptionClick={handlePreferenceChange}
      />
    </div>
  );
}

export default Preferences;

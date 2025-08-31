import { useState } from 'react';

export default function useWizard(initialStep = 2, lastStep = 5) {
  const [step, setStep] = useState(initialStep);

  const next = () => setStep((prev) => prev + 1);

  const back = () => setStep((prev) => (prev > 1 ? prev - 1 : prev));

  // Volta para o primeiro step se estiver no último
  const backToFirstFromLast = () =>
    setStep((prev) => (prev === lastStep ? 1 : prev > 1 ? prev - 1 : prev));

  //Verifica se o step atual é válido com base nos dados do formulário
  const isStepValid = (step, formData) => {
    if (!formData) return false;
    if (step === 2) return Array.isArray(formData.selectedPreferences) && formData.selectedPreferences.length > 0;
    if (step === 3) return Array.isArray(formData.selectedFeatures) && formData.selectedFeatures.length > 0;
    if (step === 4) return typeof formData.selectedRecommendationType === 'string' && formData.selectedRecommendationType !== '';
    return true;
  };

  return { step, next, back, backToFirstFromLast, isStepValid };
}

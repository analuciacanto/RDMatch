import useForm from '../../hooks/useForm';
import useProducts from '../../hooks/useProducts';
import useRecommendations from '../../hooks/useRecommendations';
import { Preferences, Features, RecommendationType } from './Form/Fields';
import VerticalStepper from '../shared/VerticalStepper';   
import Button from '../shared/Button'; 
import useWizard from '../../hooks/useWizard';
import Home from './Home/Home';
import recommendationService from '../../services/recommendation.service';
import RecommendationList from './RecommendationsList/RecommendationList';


function Wizard() {
    const { preferences, features, products } = useProducts();
    const { step, next, back, isStepValid, backToFirstFromLast } = useWizard(1);
    const { recommendations, setRecommendations } = useRecommendations(products);

    const initialFormState = {
        selectedPreferences: [],
        selectedFeatures: [],
        selectedRecommendationType: '',
    };
    const { formData, handleChange, handleReset } = useForm(initialFormState);

    const handleNext = (e) => {
        if (e) e.preventDefault();

        if (!isStepValid(step, formData)) return;

        // Calcula recomendações no step 4
        if (step === 4) {
            const recs = recommendationService.getRecommendations(formData, products);
            setRecommendations(recs);
        }

        next();
    };

    const handleBack = () => {
        back();
    };

    // Função para voltar do resultado para o início e limpar tudo
    const handleRestart = () => {
        handleReset();
        setRecommendations([]);
        backToFirstFromLast();
    };

    return (
        <>
            {step === 1 && <Home onStart={next}/>} 
            {step > 1 && step <= 4 && (
                <form className="mb-4 p-4 md:p-8" onSubmit={handleNext}>
                    <div className="flex flex-row gap-8 items-center justify-center w-full">
                        <VerticalStepper step={step} />

                        <div className="flex-1">
                            {step === 2 && (
                                <Preferences
                                    preferences={preferences}
                                    selectedPreferences={formData.selectedPreferences}
                                    onPreferenceChange={(selected) =>
                                        handleChange('selectedPreferences', selected)
                                    }
                                />
                            )}
                            {step === 3 && (
                                <Features
                                    features={features}
                                    selectedFeatures={formData.selectedFeatures}
                                    onFeatureChange={(selected) =>
                                        handleChange('selectedFeatures', selected)
                                    }
                                />
                            )}
                            {step === 4 && (
                                <RecommendationType
                                    selectedRecommendationType={formData.selectedRecommendationType}
                                    onRecommendationTypeChange={(selected) =>
                                        handleChange('selectedRecommendationType', selected)
                                    }
                                />
                            )}
                            <div className="flex flex-col-reverse md:flex-row md:justify-between gap-4 mt-8">
                            <Button variant="secondary" onClick={handleBack} type="button">
                                Voltar
                            </Button>

                            <Button
                                variant="primary"
                                onClick={handleNext}
                                type="submit"
                                disabled={!isStepValid(step, formData)}
                            >
                                Prosseguir
                            </Button>
                            </div>
                        </div>
                    </div>
                </form>
            )}
            {step === 5 && (
                <RecommendationList onBack={handleRestart} recommendations={recommendations} />
            )}
        </>
    );
}

export default Wizard;

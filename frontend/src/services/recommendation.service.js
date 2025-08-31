// Serviço de recomendação de produtos baseado em preferências e features selecionadas
const getRecommendations = (
  formData = { selectedPreferences: [], selectedFeatures: [], selectedRecommendationType: 'MultipleProducts' },
  products = []
) => {
  if (!products.length) return [];

  const { selectedPreferences = [], selectedFeatures = [], selectedRecommendationType } = formData;

  const scoredProducts = products.map(product => ({
    product,
    score: calculateScore(product, selectedPreferences, selectedFeatures)
  }));

  const validProducts = getValidProducts(scoredProducts);

  return selectTopProducts(validProducts, selectedRecommendationType);
};

export default { getRecommendations };

// Calcula o score de um produto baseado em preferências e features
const calculateScore = (product, selectedPreferences, selectedFeatures) => {
  const preferenceMatches = (product.preferences || []).filter(p => selectedPreferences.includes(p)).length;
  const featureMatches = (product.features || []).filter(f => selectedFeatures.includes(f)).length;
  return preferenceMatches + featureMatches;
};

// Filtra produtos válidos (score > 0) e ordena do maior para o menor
const getValidProducts = (scoredProducts) =>
  scoredProducts.filter(p => p.score > 0).sort((a, b) => b.score - a.score);

// Seleciona os produtos finais com base no tipo de recomendação (SingleProduct ou MultipleProducts)
const selectTopProducts = (validProducts, recommendationType) => {
  if (!validProducts.length) return [];

  if (recommendationType === 'SingleProduct') {
    const maxScore = validProducts[0].score;
    const top = validProducts.filter(p => p.score === maxScore);
    return [top[top.length - 1].product];
  } else {
    const topN = 3;

    // pega os topN produtos iniciais
    let topProducts = validProducts.slice(0, topN);

    // se o último produto do slice estiver empatado com outros depois do topN
    const lastScore = topProducts[topProducts.length - 1].score;
    const extraTied = validProducts
      .slice(topN)
      .filter(p => p.score === lastScore);

    // adiciona os empatados ao final, depois pega os últimos 3
    topProducts = [...topProducts, ...extraTied].slice(-topN);

    return topProducts.map(p => p.product);
  }
};

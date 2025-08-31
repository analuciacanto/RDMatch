import defaultImg from '../default.svg'; // imagem fallback

// Normaliza strings: remove acentos, cedilha, caracteres especiais, hífens, minúsculas, trim
function normalize(str) {
  if (!str) return '';

  return str
    .normalize('NFD')                 // separa acentos
    .replace(/[\u0300-\u036f]/g, '')  // remove acentos
    .replace(/ç/gi, 'c')              // trata cedilha
    .replace(/-/g, '')                 // remove hífens
    .replace(/[^a-z0-9\s]/gi, '')     // remove outros caracteres especiais
    .replace(/\s+/g, ' ')             // normaliza múltiplos espaços
    .toLowerCase()
    .trim();
}

// Importa todas imagens de uma pasta específica
function importAll(r) {
  const images = {};
  r.keys().forEach((item) => {
    const name = normalize(item.replace('./', '').replace(/\.\w+$/, ''));
    images[name] = r(item); // mantém a chave já normalizada
  });
  return images;
}

// Importa imagens da pasta atual
const images = importAll(
  require.context('.', false, /\.(png|jpe?g|svg)$/)
);

// Pré-computa mapa fuzzy para match parcial rápido
const fuzzyMap = {};

// Adiciona todas as variações possíveis ao fuzzyMap
Object.keys(images).forEach(key => {
  const img = images[key];

  // match exato
  fuzzyMap[key] = img;

  // match por palavras individuais
  key.split(' ').forEach(part => {
    if (part && !fuzzyMap[part]) fuzzyMap[part] = img;
  });

  // match sem espaços (tudo junto)
  const joined = key.replace(/\s+/g, '');
  if (joined && !fuzzyMap[joined]) fuzzyMap[joined] = img;
});

// Função principal para pegar a imagem
export function getImage(optionName) {
  if (!optionName) return defaultImg;
  const optionNorm = normalize(optionName);

  // busca direta no mapa
  if (fuzzyMap[optionNorm]) return fuzzyMap[optionNorm];

  // fallback
  return defaultImg;
}

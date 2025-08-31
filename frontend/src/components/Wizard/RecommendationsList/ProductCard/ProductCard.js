import React from 'react';

function ProductCard({ product, cardImage }) {

  return (
    <div className="rounded-2xl p-8 bg-white/5 text-white flex flex-col w-full h-full" style={{ minHeight: 320 }}>
      {/* Imagem do produto (placeholder se não houver) */}
      <div className="flex justify-center mb-4">
        <img
          src={cardImage|| require('../../../../assets/images/default.svg')}
          alt={product.name}
          className="w-24 h-24 object-contain rounded-lg bg-white/5"
        />
      </div>
      <div className="font-bold text-2xl mb-2 text-center">{product.name}</div>
      <div className="text-base mb-4 text-center">{product.category}</div>
      
      {/* Preferências */}
      {product.preferences && product.preferences.length > 0 && (
        <div className="mt-2">
          <div className="font-semibold text-sm mb-2">Preferências:</div>
          <ul className="list-disc list-inside text-sm">
            {product.preferences.map((pref, idx) => (
              <li key={idx}>{pref}</li>
            ))}
          </ul>
        </div>
      )}
      
      {/* Funcionalidades */}
      {product.features && product.features.length > 0 && (
        <div className="mt-2">
          <div className="font-semibold text-sm mb-2">Funcionalidades:</div>
          <ul className="list-disc list-inside text-sm">
            {product.features.map((feat, idx) => (
              <li key={idx}>{feat}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default ProductCard;

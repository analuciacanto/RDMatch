import React from 'react';
import ProductCard from '../ProductCard/ProductCard';
import { getImage } from '../../../../assets/images/CardOptions';

function RecommendationsGrid({ title, subtitle, products = [] }) {
  return (
    <div className="w-full min-h-[700px] flex flex-col gap-8">
      {/* Título e Subtítulo */}
      <div className="flex-shrink-0 mb-6 text-center md:text-left">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-2">
          {title}
        </h1>
        <h4 className="text-sm sm:text-base md:text-lg text-white">
          {subtitle}
        </h4>
      </div>

      {/* Grid de ProductCards */}
      <ul
        className="grid gap-6 sm:gap-8 w-full grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
        style={{ gridAutoRows: 'minmax(320px, 1fr)' }}
      >
        {products.map((product, index) => (
          <li key={product.id || index} className="flex">
            <ProductCard product={product} cardImage={getImage(product.name)} />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default RecommendationsGrid;

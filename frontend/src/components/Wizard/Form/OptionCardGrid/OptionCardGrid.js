import React from 'react';
import OptionCard from '../OptionCard/OptionCard';
import { getImage } from '../../../../assets/images/CardOptions';

function OptionCardGrid({ options, selectedOptions = [], onOptionClick }) {
  return (
    <ul
      className={`
        grid gap-4 sm:gap-4 md:gap-6 lg:gap-8 w-full
        grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4
      `}
      style={{ gridAutoRows: 'minmax(180px, 1fr)' }}
    >
      {options.map((option, index) => (
        <li key={index} className="flex">
          <OptionCard
            selected={selectedOptions.includes(option)}
            onClick={() => onOptionClick(option)}
            className="w-full h-full max-h-[250px]"
            cardImage={getImage(option)}
          >
            {option}
          </OptionCard>
        </li>
      ))}
    </ul>
  );
}

export default OptionCardGrid;

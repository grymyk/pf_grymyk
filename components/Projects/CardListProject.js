import { useState } from 'react';
import Card from './Card'
import FilterButton from './FilterButton.js';

const FILTER_MAP = {
  Architecture: (card) => card.category === 'architecture',
  Software: (card) => card.category === 'software',
  Sketches: (card) => card.category === 'sketches',
  Tutorship: (card) => card.category === 'tutorship',
  All: () => true,
};

const FILTER_NAMES = Object.keys(FILTER_MAP);

export default function WorkCardListProject({ data }) {
    const [filter, setFilter] = useState('Architecture')

    const filterList = FILTER_NAMES.map( (name) => (
      <FilterButton
        key = { name }
        name = { name}
        isPressed = { name === filter }
        setFilter = { setFilter }
      />
    ));

    return (
        <div>
            <div className="text-gray-500 text-4xl leading-none tracking-tight my-3 dark:text-gray-300 font-Spartan">
              Projects
            </div>

            <div className="flex items-center justify-center px-5 pt-7 font-Spartan">
                { filterList }
            </div>

            {<div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 py-7 pb-40">
              {data 
                && data
                    .filter(FILTER_MAP[filter])
                    .map(({ tools, id, link, imgUrl, title, description }) => (
                      <Card
                          tools = { tools }
                          key = { id }
                          link = { link }
                          imgUrl = { imgUrl }
                          title = { title }
                          description = { description }
                      />
                  ))}
            </div>}
      </div>
    )
}
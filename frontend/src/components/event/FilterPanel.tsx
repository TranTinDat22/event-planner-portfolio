import React from 'react';

/**
 * A panel component that displays filter options for events, grouped by categories such as Theme, Type, Location, and Status.
 *
 * @param filters - An object representing the currently selected filter options, where the key is the filter category and the value is the selected option.
 * @param onChange - Callback function invoked when a filter option is toggled. Receives the filter category, the option, and the checked state as arguments.
 */
export const FiltersPanel: React.FC<{
  filters: Record<string, string>;
  onChange: (filterKey: string, option: string, checked: boolean) => void;
}> = ({ filters, onChange }) => {
  const sections: Record<string, string[]> = {
    Theme: ['Party', 'Competition', 'Anniversary', 'Wedding', 'Webinar', 'Meeting', 'Conference' , 'Other'],
    Type: ['Public', 'Private'],
    Location: ['Ho Chi Minh', 'Ha Noi'],
    Status: ['Coming Soon', 'Completed', 'Ongoing'],
  };  

  return (
    <div className="w-64 p-4 bg-cyan-500/5 rounded-2xl shadow">
      <h2 className="text-lg font-semibold text-cyan-500 mb-4">Filters</h2>
      {Object.entries(sections).map(([section, options]) => (
        <div key={section} className="mb-4">
          <h3 className="text-sm font-semibold mb-2">{section}</h3>
          {options.map((option) => (
            <label key={option} className="block text-sm mb-1">
              <input
                type="checkbox"
                className="mr-2 hover:cursor-pointer"
                checked={filters[section] === option}
                onChange={(e) => onChange(section, option, e.target.checked)}
              />
              {option}
            </label>
          ))}
        </div>
      ))}
    </div>
  );
};

import { useState } from 'react';
import colors from '../../constants/colors';

const SearchBar = ({
  placeholder = 'Search restaurants, dishes...',
  onSearch,
  onFilter,
  onLocationChange,
  showFilterButton = true,
  showLocationButton = false,
  variant = 'default',
  className = '',
  searchValue = '',
  onChange,
}) => {
  const [localSearchValue, setLocalSearchValue] = useState(searchValue);
  const [isFocused, setIsFocused] = useState(false);

  /**
   * Handle input value changes
   */
  const handleSearchChange = (e) => {
    const value = e.target.value;
    setLocalSearchValue(value);
    if (onChange) {
      onChange(value);
    }
  };

  /**
   * Trigger search query
   */
  const handleSearchSubmit = () => {
    if (onSearch) {
      onSearch(localSearchValue);
    }
  };

  /**
   * Handle Enter key press to submit search
   */
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearchSubmit();
    }
  };

  /**
   * Trigger filter callback
   */
  const handleFilterClick = () => {
    if (onFilter) {
      onFilter();
    }
  };

  /**
   * Trigger location change callback
   */
  const handleLocationClick = () => {
    if (onLocationChange) {
      onLocationChange();
    }
  };

  // Variant styles - note: use static color values for Tailwind to work properly
  const variantStyles = {
    default: {
      container: 'w-full max-w-2xl',
      input: 'py-3 px-4',
      gap: 'gap-2',
    },
    compact: {
      container: 'w-full',
      input: 'py-2 px-3 text-sm',
      gap: 'gap-1',
    },
    'full-width': {
      container: 'w-full',
      input: 'py-3 px-4',
      gap: 'gap-2',
    },
  };

  const currentVariant = variantStyles[variant] || variantStyles.default;

  return (
    <div className={`${currentVariant.container} ${className}`}>
      <div
        className={`flex items-center ${currentVariant.gap} bg-white rounded-lg shadow-md transition-all duration-300 border-2 ${
          isFocused ? 'border-[#FF8C42]' : 'border-gray-200'
        }`}
      >
        {/* Search Icon */}
        <div className="pl-4 text-gray-400">
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>

        {/* Search Input */}
        <input
          type="text"
          placeholder={placeholder}
          value={localSearchValue}
          onChange={handleSearchChange}
          onKeyPress={handleKeyPress}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className={`flex-1 outline-none ${currentVariant.input} bg-white placeholder-gray-400 text-gray-700`}
          style={{
            color: colors.neutral.gray900,
          }}
        />

        {/* Location Button */}
        {showLocationButton && (
          <button
            onClick={handleLocationClick}
            className="px-3 py-2 mx-1 rounded-lg transition-all duration-200 hover:bg-gray-100 flex items-center gap-1 text-gray-600 hover:text-gray-800"
            title="Change location"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
          </button>
        )}

        {/* Filter Button */}
        {showFilterButton && (
          <button
            onClick={handleFilterClick}
            className="px-3 py-2 mx-1 rounded-lg transition-all duration-200 hover:bg-gray-100 flex items-center gap-1 text-gray-600 hover:text-gray-800"
            title="Open filters"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
              />
            </svg>
          </button>
        )}

        {/* Search Button */}
        <button
          onClick={handleSearchSubmit}
          className="mr-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 flex items-center gap-2 text-white hover:shadow-lg active:scale-95"
          style={{
            backgroundColor: colors.primary.orange,
          }}
          onMouseEnter={(e) =>
            (e.target.style.backgroundColor = colors.primary.orangeLight)
          }
          onMouseLeave={(e) =>
            (e.target.style.backgroundColor = colors.primary.orange)
          }
          title="Search"
        >
          <span className="hidden sm:inline">Search</span>
          <svg
            className="w-4 h-4"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z"
              clipRule="evenodd"
            />
          </svg>
        </button>
      </div>

      {/* Search suggestions or helper text */}
      {isFocused && localSearchValue.length === 0 && (
        <div className="mt-3 text-sm text-gray-500">
          <p className="mb-2 font-medium" style={{ color: colors.neutral.gray600 }}>
            Quick tips:
          </p>
          <ul className="list-disc list-inside space-y-1">
            <li>Search by restaurant name</li>
            <li>Search by dish name</li>
            <li>Use filters for better results</li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default SearchBar;

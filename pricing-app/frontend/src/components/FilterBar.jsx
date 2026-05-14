import React from 'react';

const FilterBar = () => {
  return (
    <div className="bg-white border border-gray-200 rounded shadow-sm p-4 mb-4 flex flex-wrap items-center gap-4">
      <div className="flex items-center">
        <span className="bg-gray-100 border border-gray-300 px-3 py-1.5 text-sm text-gray-700 rounded-l">Línea</span>
        <select className="border border-l-0 border-gray-300 px-3 py-1.5 text-sm rounded-r focus:ring-0 focus:border-gray-400 outline-none text-gray-700">
          <option>Seleccionar...</option>
          <option>Abarrotes</option>
        </select>
      </div>
      <div className="flex items-center">
        <span className="bg-gray-100 border border-gray-300 px-3 py-1.5 text-sm text-gray-700 rounded-l">Sublínea</span>
        <select className="border border-l-0 border-gray-300 px-3 py-1.5 text-sm rounded-r focus:ring-0 focus:border-gray-400 outline-none text-gray-700">
          <option>Seleccionar...</option>
          <option>Enlatados</option>
          <option>Pescados</option>
        </select>
      </div>
      <div className="flex items-center">
        <span className="bg-gray-100 border border-gray-300 px-3 py-1.5 text-sm text-gray-700 rounded-l">Clasificación de Precios</span>
        <select className="border border-l-0 border-gray-300 px-3 py-1.5 text-sm rounded-r focus:ring-0 focus:border-gray-400 outline-none text-gray-700">
          <option>Seleccionar...</option>
        </select>
      </div>
      <div className="flex items-center">
        <span className="bg-gray-100 border border-gray-300 px-3 py-1.5 text-sm text-gray-700 rounded-l">Segmentación</span>
        <select className="border border-l-0 border-gray-300 px-3 py-1.5 text-sm rounded-r focus:ring-0 focus:border-gray-400 outline-none text-gray-700">
          <option>Seleccionar...</option>
        </select>
      </div>
    </div>
  );
};

export default FilterBar;

import React from 'react';
import { updateResult } from '../services/api';

const PricingTable = ({ data, setData }) => {
  const handleNChange = async (index, newN) => {
    const newData = [...data];
    newData[index].n = parseInt(newN) || 0;
    setData(newData);
    // Sync with backend (in a real app we'd debounce this or save on 'Save' button)
    await updateResult(newData[index].id, { n: newData[index].n });
  };

  const handlePriceChange = async (index, segment, newPrice) => {
    const price = parseFloat(newPrice) || 0;
    const newData = [...data];
    const row = newData[index];
    
    if (segment === 1) row.precio_final_s1 = price;
    if (segment === 2) row.precio_final_s2 = price;
    if (segment === 3) row.precio_final_s3 = price;
    
    // Recalculate margins locally for immediate feedback
    const minimo = row.minimo || 0;
    if (minimo > 0 && price > 0) {
      const margin = ((price - minimo) / price) * 100;
      if (segment === 1) row.margen_s1 = margin;
      if (segment === 2) row.margen_s2 = margin;
      if (segment === 3) row.margen_s3 = margin;
    }
    
    setData(newData);
    
    // Sync with backend
    await updateResult(row.id, {
      precio_final_s1: row.precio_final_s1,
      precio_final_s2: row.precio_final_s2,
      precio_final_s3: row.precio_final_s3,
    });
  };

  const formatMargin = (margin) => {
    if (margin === null || margin === undefined) return '';
    return margin.toFixed(2) + '%';
  };

  const formatPrice = (price) => {
    if (price === null || price === undefined) return '';
    return price.toFixed(2);
  };

  return (
    <div className="bg-white p-4 border border-gray-200 rounded shadow-sm mb-8">
      <div className="overflow-x-auto border border-gray-300 bg-white shadow-sm">
        <table className="w-full min-w-[1500px] text-[13px] border-collapse">
          <thead>
            <tr>
              <th className="bg-gray-50 text-gray-700 font-bold text-center p-2 border-b-2 border-gray-300">Clave</th>
              <th className="bg-gray-50 text-gray-700 font-bold text-center p-2 border-b-2 border-gray-300">Nombre de<br/>Artículo</th>
              <th className="bg-gray-50 text-gray-700 font-bold text-center p-2 border-b-2 border-gray-300">Minimo</th>
              <th className="bg-gray-50 text-gray-700 font-bold text-center p-2 border-b-2 border-gray-300">2! Minimo</th>
              <th className="bg-gray-50 text-gray-700 font-bold text-center p-2 border-b-2 border-gray-300">contar</th>
              <th className="bg-gray-50 text-gray-700 font-bold text-center p-2 border-b-2 border-gray-300">n</th>
              <th className="bg-gray-50 text-gray-700 font-bold text-center p-2 border-b-2 border-gray-300">Tipo de precio</th>
              <th className="bg-gray-50 text-gray-700 font-bold text-center p-2 border-b-2 border-gray-300">Sucursal</th>
              <th className="bg-gray-50 text-gray-700 font-bold text-center p-2 border-b-2 border-gray-300">Competencia</th>
              <th className="bg-gray-50 text-gray-700 font-bold text-center p-2 border-b-2 border-gray-300">Ticket</th>
              <th className="bg-gray-50 text-gray-700 font-bold text-center p-2 border-b-2 border-gray-300">TOPE 1</th>
              <th className="bg-gray-50 text-gray-700 font-bold text-center p-2 border-b-2 border-gray-300">TOPE 2</th>
              <th className="bg-gray-50 text-gray-700 font-bold text-center p-2 border-b-2 border-gray-300">TOPE 3</th>
              <th className="bg-gray-50 text-gray-700 font-bold text-center p-2 border-b-2 border-gray-300">$ Final<br/>Segmento 1</th>
              <th className="bg-gray-50 text-gray-700 font-bold text-center p-2 border-b-2 border-gray-300">% Margen S1</th>
              <th className="bg-gray-50 text-gray-700 font-bold text-center p-2 border-b-2 border-gray-300">$ Final<br/>Segmento 2</th>
              <th className="bg-gray-50 text-gray-700 font-bold text-center p-2 border-b-2 border-gray-300">% Margen S2</th>
              <th className="bg-gray-50 text-gray-700 font-bold text-center p-2 border-b-2 border-gray-300">$ Final<br/>Segmento 3</th>
              <th className="bg-gray-50 text-gray-700 font-bold text-center p-2 border-b-2 border-gray-300">% Margen S3</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, index) => (
              <tr key={row.id} className="even:bg-gray-50 border-b border-gray-200">
                <td className="p-2 border border-gray-200 text-left relative before:absolute before:top-0 before:left-0 before:border-t-[6px] before:border-t-green-500 before:border-r-[6px] before:border-r-transparent">
                  {row.clave_articulo}
                </td>
                <td className="p-2 border border-gray-200 text-left">{row.nombre_articulo}</td>
                <td className="p-2 border border-gray-200 text-right">${formatPrice(row.minimo)}</td>
                <td className="p-2 border border-gray-200 text-right">${formatPrice(row.segundo_minimo)}</td>
                <td className="p-2 border border-gray-200 text-center">{row.contar}</td>
                <td className="p-2 border border-gray-200 text-center">
                  <input 
                    type="number" 
                    className="w-[60px] p-1 border border-gray-300 rounded text-center text-[13px] outline-none focus:border-gray-400 focus:ring-1 focus:ring-gray-400"
                    value={row.n || ''}
                    onChange={(e) => handleNChange(index, e.target.value)}
                  />
                </td>
                <td className="p-2 border border-gray-200 text-left">{row.tipo_precio}</td>
                <td className="p-2 border border-gray-200 text-left">{row.sucursal}</td>
                <td className="p-2 border border-gray-200 text-left">{row.competencia}</td>
                <td className="p-2 border border-gray-200 text-center">{row.ticket}</td>
                <td className="p-2 border border-gray-200 text-center">{row.tope_1}</td>
                <td className="p-2 border border-gray-200 text-center">{row.tope_2}</td>
                <td className="p-2 border border-gray-200 text-center">{row.tope_3}</td>
                
                {/* Segmento 1 */}
                <td className="p-2 border border-gray-200 bg-lime-400 font-bold">
                  <div className="flex justify-end items-center">
                    <span>$</span>
                    <input 
                      type="number" step="0.01"
                      className="w-[70px] p-0.5 bg-transparent border border-transparent text-right text-[13px] font-bold outline-none focus:bg-white focus:border-gray-400 focus:rounded"
                      value={row.precio_final_s1 || ''}
                      onChange={(e) => handlePriceChange(index, 1, e.target.value)}
                    />
                  </div>
                </td>
                <td className={`p-2 border border-gray-200 text-right ${row.margen_s1 < 0 ? 'text-red-600' : ''}`}>
                  {formatMargin(row.margen_s1)}
                </td>

                {/* Segmento 2 */}
                <td className="p-2 border border-gray-200 bg-lime-300 font-bold">
                  <div className="flex justify-end items-center">
                    <span>$</span>
                    <input 
                      type="number" step="0.01"
                      className="w-[70px] p-0.5 bg-transparent border border-transparent text-right text-[13px] font-bold outline-none focus:bg-white focus:border-gray-400 focus:rounded"
                      value={row.precio_final_s2 || ''}
                      onChange={(e) => handlePriceChange(index, 2, e.target.value)}
                    />
                  </div>
                </td>
                <td className={`p-2 border border-gray-200 text-right ${row.margen_s2 < 0 ? 'text-red-600' : ''}`}>
                  {formatMargin(row.margen_s2)}
                </td>

                {/* Segmento 3 */}
                <td className="p-2 border border-gray-200 bg-lime-500 font-bold">
                  <div className="flex justify-end items-center">
                    <span>$</span>
                    <input 
                      type="number" step="0.01"
                      className="w-[70px] p-0.5 bg-transparent border border-transparent text-right text-[13px] font-bold outline-none focus:bg-white focus:border-gray-400 focus:rounded"
                      value={row.precio_final_s3 || ''}
                      onChange={(e) => handlePriceChange(index, 3, e.target.value)}
                    />
                  </div>
                </td>
                <td className={`p-2 border border-gray-200 text-right ${row.margen_s3 < 0 ? 'text-red-600' : ''}`}>
                  {formatMargin(row.margen_s3)}
                </td>
              </tr>
            ))}
            {data.length === 0 && (
              <tr>
                <td colSpan="19" className="text-center p-4 text-gray-500">Carga un archivo Base A para comenzar</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PricingTable;

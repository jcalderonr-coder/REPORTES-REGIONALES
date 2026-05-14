import React from 'react';

const HistoryDetailModal = ({ isOpen, onClose, detailData }) => {
  if (!isOpen) return null;

  const formatMargin = (margin) => {
    if (margin === null || margin === undefined) return '';
    return margin.toFixed(2) + '%';
  };

  const formatPrice = (price) => {
    if (price === null || price === undefined) return '';
    return price.toFixed(2);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-8">
      <div className="bg-white w-full max-w-[1400px] max-h-[90vh] overflow-hidden rounded-lg flex flex-col shadow-xl">
        <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-gray-50">
          <h3 className="font-bold text-gray-700">Detalle de Ajustes</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        </div>
        
        <div className="p-4 overflow-auto flex-1">
          <div className="border border-gray-300 bg-white">
            <table className="w-full min-w-[1500px] text-[13px] border-collapse">
              <thead>
                <tr>
                  <th className="bg-gray-50 text-gray-700 font-bold text-center p-2 border-b-2 border-gray-300">Clave</th>
                  <th className="bg-gray-50 text-gray-700 font-bold text-center p-2 border-b-2 border-gray-300">Nombre de Artículo</th>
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
                  <th className="bg-gray-50 text-gray-700 font-bold text-center p-2 border-b-2 border-gray-300">$ Final S1</th>
                  <th className="bg-gray-50 text-gray-700 font-bold text-center p-2 border-b-2 border-gray-300">% Margen S1</th>
                  <th className="bg-gray-50 text-gray-700 font-bold text-center p-2 border-b-2 border-gray-300">$ Final S2</th>
                  <th className="bg-gray-50 text-gray-700 font-bold text-center p-2 border-b-2 border-gray-300">% Margen S2</th>
                  <th className="bg-gray-50 text-gray-700 font-bold text-center p-2 border-b-2 border-gray-300">$ Final S3</th>
                  <th className="bg-gray-50 text-gray-700 font-bold text-center p-2 border-b-2 border-gray-300">% Margen S3</th>
                </tr>
              </thead>
              <tbody>
                {detailData.map((row) => (
                  <tr key={row.id} className="even:bg-gray-50 border-b border-gray-200">
                    <td className="p-2 border border-gray-200 text-left relative before:absolute before:top-0 before:left-0 before:border-t-[6px] before:border-t-green-500 before:border-r-[6px] before:border-r-transparent">
                      {row.clave_articulo}
                    </td>
                    <td className="p-2 border border-gray-200 text-left">{row.nombre_articulo}</td>
                    <td className="p-2 border border-gray-200 text-right">${formatPrice(row.minimo)}</td>
                    <td className="p-2 border border-gray-200 text-right">${formatPrice(row.segundo_minimo)}</td>
                    <td className="p-2 border border-gray-200 text-center">{row.contar}</td>
                    <td className="p-2 border border-gray-200 text-center">{row.n}</td>
                    <td className="p-2 border border-gray-200 text-left">{row.tipo_precio}</td>
                    <td className="p-2 border border-gray-200 text-left">{row.sucursal}</td>
                    <td className="p-2 border border-gray-200 text-left">{row.competencia}</td>
                    <td className="p-2 border border-gray-200 text-center">{row.ticket}</td>
                    <td className="p-2 border border-gray-200 text-center">{row.tope_1}</td>
                    <td className="p-2 border border-gray-200 text-center">{row.tope_2}</td>
                    <td className="p-2 border border-gray-200 text-center">{row.tope_3}</td>
                    <td className="p-2 border border-gray-200 bg-lime-400 font-bold text-right">${formatPrice(row.precio_final_s1)}</td>
                    <td className={`p-2 border border-gray-200 text-right ${row.margen_s1 < 0 ? 'text-red-600' : ''}`}>{formatMargin(row.margen_s1)}</td>
                    <td className="p-2 border border-gray-200 bg-lime-300 font-bold text-right">${formatPrice(row.precio_final_s2)}</td>
                    <td className={`p-2 border border-gray-200 text-right ${row.margen_s2 < 0 ? 'text-red-600' : ''}`}>{formatMargin(row.margen_s2)}</td>
                    <td className="p-2 border border-gray-200 bg-lime-500 font-bold text-right">${formatPrice(row.precio_final_s3)}</td>
                    <td className={`p-2 border border-gray-200 text-right ${row.margen_s3 < 0 ? 'text-red-600' : ''}`}>{formatMargin(row.margen_s3)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        
        <div className="p-4 border-t border-gray-200 bg-gray-50 flex justify-end">
          <button 
            onClick={onClose}
            className="bg-[#5cb85c] hover:bg-[#449d44] text-white px-5 py-2 rounded text-sm transition-colors shadow-sm font-bold"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};

export default HistoryDetailModal;

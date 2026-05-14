import React from 'react';

const HistoryTable = ({ history, onOpenDetail }) => {
  return (
    <div className="bg-white p-4 border border-gray-200 rounded shadow-sm">
      <h2 className="text-lg font-bold mb-4 text-gray-700">Historial de Ajustes</h2>
      <div className="overflow-x-auto border border-gray-300 bg-white shadow-sm">
        <table className="w-full text-[13px] border-collapse">
          <thead>
            <tr>
              <th className="bg-gray-50 text-gray-700 font-bold text-left p-2 border-b-2 border-gray-300 w-1/4">Fecha</th>
              <th className="bg-gray-50 text-gray-700 font-bold text-center p-2 border-b-2 border-gray-300">Claves Ajustadas</th>
              <th className="bg-gray-50 text-gray-700 font-bold text-left p-2 border-b-2 border-gray-300">Segmentos</th>
              <th className="bg-gray-50 text-gray-700 font-bold text-center p-2 border-b-2 border-gray-300">Detalle</th>
            </tr>
          </thead>
          <tbody>
            {history.map((item) => (
              <tr key={item.id} className="even:bg-gray-50 border-b border-gray-200">
                <td className="p-2 border border-gray-200 text-left">{item.fecha}</td>
                <td className="p-2 border border-gray-200 text-center">{item.claves_ajustadas}</td>
                <td className="p-2 border border-gray-200 text-left">{item.segmentos}</td>
                <td className="p-2 border border-gray-200 text-center">
                  <button 
                    onClick={() => onOpenDetail(item.id)}
                    className="bg-[#337ab7] hover:bg-[#286090] text-white px-3 py-1 rounded text-xs transition-colors"
                  >
                    Detalle
                  </button>
                </td>
              </tr>
            ))}
            {history.length === 0 && (
              <tr>
                <td colSpan="4" className="text-center p-4 text-gray-500">No hay historial de ajustes</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default HistoryTable;

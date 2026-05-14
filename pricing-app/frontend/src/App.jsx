import React, { useState, useEffect, useRef } from 'react';
import FilterBar from './components/FilterBar';
import PricingTable from './components/PricingTable';
import HistoryTable from './components/HistoryTable';
import HistoryDetailModal from './components/HistoryDetailModal';
import { uploadBaseA, getResults, saveResults, getHistory, getHistoryDetail } from './services/api';

function App() {
  const [data, setData] = useState([]);
  const [history, setHistory] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalData, setModalData] = useState([]);
  const [currentFileId, setCurrentFileId] = useState(null);
  const [loading, setLoading] = useState(false);
  
  const fileInputRef = useRef(null);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const historyData = await getHistory();
      setHistory(historyData);
    } catch (error) {
      console.error("Error fetching history:", error);
    }
  };

  const handleFileUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;
    
    setLoading(true);
    try {
      const result = await uploadBaseA(file);
      setCurrentFileId(result.file_id);
      
      // Fetch results after processing
      const resultsData = await getResults(result.file_id);
      setData(resultsData);
    } catch (error) {
      console.error("Error uploading file:", error);
      alert("Error al cargar el archivo");
    } finally {
      setLoading(false);
      // Reset input
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleSave = async () => {
    if (!currentFileId) return;
    setLoading(true);
    try {
      await saveResults(currentFileId);
      alert("Guardado exitosamente");
      fetchHistory();
    } catch (error) {
      console.error("Error saving results:", error);
      alert("Error al guardar");
    } finally {
      setLoading(false);
    }
  };

  const openHistoryDetail = async (historyId) => {
    try {
      const detail = await getHistoryDetail(historyId);
      setModalData(detail);
      setIsModalOpen(true);
    } catch (error) {
      console.error("Error fetching history detail:", error);
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen p-8">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold text-gray-800">Tabla de Precios y Márgenes</h1>
        <div className="flex gap-2">
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileUpload} 
            className="hidden" 
            accept=".xlsx,.xls,.xlsm"
          />
          <button 
            onClick={() => fileInputRef.current.click()}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded text-sm transition-colors shadow-sm"
            disabled={loading}
          >
            {loading ? 'Cargando...' : 'Cargar BASE A'}
          </button>
        </div>
      </div>
      
      <FilterBar />
      
      <PricingTable data={data} setData={setData} />
      
      <div className="mt-4 flex justify-end gap-3 mb-8">
        <button 
          onClick={handleSave}
          className="bg-[#337ab7] hover:bg-[#286090] text-white px-5 py-2 rounded text-sm transition-colors shadow-sm"
          disabled={!currentFileId || loading}
        >
          Aceptar y Guardar
        </button>
        <button className="bg-[#5cb85c] hover:bg-[#449d44] text-white px-5 py-2 rounded text-sm transition-colors shadow-sm">
          Cancelar
        </button>
      </div>

      <HistoryTable history={history} onOpenDetail={openHistoryDetail} />
      
      <HistoryDetailModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        detailData={modalData}
      />
    </div>
  );
}

export default App;

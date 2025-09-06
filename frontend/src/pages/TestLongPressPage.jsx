import React, { useState } from 'react';
import LogoWithQuickActions from '../components/LogoWithQuickActions';
import QuickActionsMenu from '../components/QuickActionsMenu';

const TestLongPressPage = () => {
  const [showTestMenu, setShowTestMenu] = useState(false);
  
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="text-center space-y-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Test de Long Press
        </h1>
        
        <p className="text-gray-600 max-w-md mx-auto">
          Mantén presionado el logo por 600ms para activar el menú de acciones rápidas.
          Deberías ver logs en la consola del navegador y aparecer un menú.
        </p>
        
        {/* Logo centrado para testing */}
        <div className="relative">
          <div className="flex items-center justify-center">
            <LogoWithQuickActions size={48} className="p-4 bg-white rounded-full shadow-lg" enableQuickActions={false} />
          </div>
          
          <p className="text-sm text-gray-500 mt-4">
            ⬆️ Mantén presionado este logo
          </p>
        </div>
        
        {/* Botón de prueba directo */}
        <div className="bg-white p-6 rounded-lg shadow-lg max-w-md mx-auto">
          <h3 className="font-semibold text-gray-900 mb-4">Test Directo del Menú:</h3>
          <button
            onClick={() => setShowTestMenu(true)}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg"
          >
            Mostrar Menú Directamente
          </button>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-lg max-w-md mx-auto">
          <h3 className="font-semibold text-gray-900 mb-4">Instrucciones de Debug:</h3>
          <ol className="text-left text-sm text-gray-600 space-y-2">
            <li>1. Abre la consola del navegador (F12)</li>
            <li>2. Mantén presionado el logo por más de 600ms</li>
            <li>3. Busca logs que empiecen con 🔄, 🎯, 🖱️, 👆</li>
            <li>4. Verifica si aparece un menú con opciones</li>
          </ol>
        </div>
        
        {/* Logo fixed como en FeedPage para comparación */}
        <div 
          className="fixed top-4 right-4 z-[9999] flex items-center justify-center w-12 h-12 rounded-full bg-white/95 backdrop-blur-md border border-gray-200/60 shadow-lg"
          style={{ 
            position: 'fixed',
            top: '16px',
            right: '16px',
            zIndex: 9999,
          }}
        >
          <LogoWithQuickActions size={24} />
        </div>
        
        <div className="fixed top-20 right-4 text-xs text-gray-500 bg-white px-2 py-1 rounded">
          ⬆️ Logo fijo (como en Feed)
        </div>
      </div>
      
      {/* Test menu directo */}
      <QuickActionsMenu 
        isVisible={showTestMenu}
        onClose={() => setShowTestMenu(false)}
        onActionSelect={(action) => console.log('Action selected:', action)}
      />
    </div>
  );
};

export default TestLongPressPage;
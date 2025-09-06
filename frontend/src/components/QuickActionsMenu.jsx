import React, { useState, useEffect, useRef } from 'react';
import { Search, MessageCircle, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../hooks/use-toast';

const QuickActionsMenu = ({ isVisible, onClose, onActionSelect }) => {
  const menuRef = useRef(null);
  const navigate = useNavigate();
  const { toast } = useToast();

  console.log('🎨 QuickActionsMenu render - isVisible:', isVisible);

  const handleActionClick = (actionType) => {
    console.log('🎯 Action clicked:', actionType);
    
    switch (actionType) {
      case 'search':
        toast({
          title: "🔍 Abriendo búsqueda...",
          description: "Navegando a la página de búsqueda",
        });
        navigate('/search');
        break;
      case 'stories':
        toast({
          title: "📸 Abriendo historias...",
          description: "Navegando a historias",
        });
        navigate('/moments');
        break;
      default:
        break;
    }
    
    onClose();
    
    if (onActionSelect) {
      onActionSelect(actionType);
    }
  };

  if (!isVisible) {
    console.log('🎨 QuickActionsMenu not rendering - not visible');
    return null;
  }

  console.log('🎨 QuickActionsMenu RENDERING');

  return (
    <div 
      ref={menuRef}
      className="fixed inset-0 z-[10000]"
      style={{ 
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 10000,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        backdropFilter: 'blur(8px)',
      }}
    >
      {/* Contenedor posicionado cerca del logo superior derecho */}
      <div 
        className="absolute"
        style={{
          top: '80px',    // Justo debajo del logo superior derecho
          right: '20px',  // Alineado con el logo superior derecho
        }}
      >
        {/* Botón Búsqueda */}
        <button
          onClick={() => handleActionClick('search')}
          className="block w-16 h-16 rounded-full bg-white shadow-xl flex items-center justify-center hover:scale-110 transition-all duration-300 hover:shadow-2xl mb-4"
          style={{ 
            background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
            border: '3px solid rgba(102, 126, 234, 0.2)',
          }}
        >
          <Search size={24} className="text-gray-700" />
          <div className="absolute -left-20 top-1/2 transform -translate-y-1/2 px-3 py-1 bg-black/90 text-white text-xs rounded-lg font-medium whitespace-nowrap">
            Búsqueda
          </div>
        </button>

        {/* Botón Historias */}
        <button
          onClick={() => handleActionClick('stories')}
          className="block w-16 h-16 rounded-full bg-white shadow-xl flex items-center justify-center hover:scale-110 transition-all duration-300 hover:shadow-2xl mb-4"
          style={{ 
            background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
            border: '3px solid rgba(102, 126, 234, 0.2)',
          }}
        >
          <MessageCircle size={24} className="text-gray-700" />
          <div className="absolute -left-16 top-1/2 transform -translate-y-1/2 px-3 py-1 bg-black/90 text-white text-xs rounded-lg font-medium whitespace-nowrap">
            Historias
          </div>
        </button>

        {/* Botón cerrar */}
        <button
          onClick={onClose}
          className="block w-12 h-12 bg-red-500 hover:bg-red-600 rounded-full flex items-center justify-center shadow-lg transition-all duration-200 hover:scale-105 mx-auto"
        >
          <X size={18} className="text-white" />
        </button>
      </div>

      {/* Instrucciones en la parte inferior */}
      <div className="absolute bottom-16 left-1/2 transform -translate-x-1/2 px-6 py-3 bg-black/90 text-white text-sm rounded-xl font-medium">
        ✨ Selecciona una acción rápida
      </div>
    </div>
  );
};

export default QuickActionsMenu;
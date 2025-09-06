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
      className="fixed inset-0 z-[10000] flex items-center justify-center"
      style={{ 
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 10000,
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        backdropFilter: 'blur(10px)',
      }}
    >
      {/* Logo central */}
      <div className="relative">
        <div 
          className="w-20 h-20 rounded-full shadow-2xl flex items-center justify-center"
          style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          }}
        >
          <img
            src="https://customer-assets.emergentagent.com/job_red-circle-edit/artifacts/7rnoyyyr_file_00000000f1a8620ab186d3fbdb296465.png"
            alt="Logo"
            className="w-10 h-10 object-contain rounded"
          />
        </div>

        {/* Botón cerrar */}
        <button
          onClick={onClose}
          className="absolute -top-2 -right-2 w-8 h-8 bg-red-500 hover:bg-red-600 rounded-full flex items-center justify-center shadow-lg"
        >
          <X size={16} className="text-white" />
        </button>

        {/* Botón Búsqueda */}
        <button
          onClick={() => handleActionClick('search')}
          className="absolute w-16 h-16 rounded-full bg-white shadow-lg flex items-center justify-center hover:scale-110 transition-transform"
          style={{ 
            left: '-90px',
            top: '10px',
          }}
        >
          <Search size={28} className="text-gray-700" />
          <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 px-2 py-1 bg-black/80 text-white text-xs rounded">
            Buscar
          </div>
        </button>

        {/* Botón Historias */}
        <button
          onClick={() => handleActionClick('stories')}
          className="absolute w-16 h-16 rounded-full bg-white shadow-lg flex items-center justify-center hover:scale-110 transition-transform"
          style={{ 
            right: '-90px',
            top: '10px',
          }}
        >
          <MessageCircle size={28} className="text-gray-700" />
          <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 px-2 py-1 bg-black/80 text-white text-xs rounded">
            Historias
          </div>
        </button>
      </div>

      {/* Instrucciones */}
      <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 px-4 py-2 bg-black/80 text-white text-sm rounded-lg">
        Selecciona una acción rápida
      </div>
    </div>
  );
};

export default QuickActionsMenu;
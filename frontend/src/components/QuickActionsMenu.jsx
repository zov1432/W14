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
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        backdropFilter: 'blur(8px)',
      }}
    >
      {/* Contenedor circular central */}
      <div className="relative">
        {/* Círculo de fondo semi-transparente para el efecto */}
        <div 
          className="absolute w-64 h-64 rounded-full opacity-20"
          style={{
            background: 'radial-gradient(circle, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0.1) 70%, transparent 100%)',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
          }}
        />

        {/* Logo central */}
        <div 
          className="w-20 h-20 rounded-full shadow-2xl flex items-center justify-center relative z-10"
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

        {/* Botón Búsqueda - Posición superior izquierda */}
        <button
          onClick={() => handleActionClick('search')}
          className="absolute w-16 h-16 rounded-full bg-white shadow-xl flex items-center justify-center hover:scale-110 transition-all duration-300 hover:shadow-2xl"
          style={{ 
            left: '-70px',
            top: '-70px',
            background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
            border: '3px solid rgba(102, 126, 234, 0.2)',
          }}
        >
          <Search size={24} className="text-gray-700" />
          <div className="absolute -bottom-10 left-1/2 transform -translate-x-1/2 px-3 py-1 bg-black/90 text-white text-xs rounded-lg font-medium">
            Búsqueda
          </div>
        </button>

        {/* Botón Historias - Posición inferior derecha */}
        <button
          onClick={() => handleActionClick('stories')}
          className="absolute w-16 h-16 rounded-full bg-white shadow-xl flex items-center justify-center hover:scale-110 transition-all duration-300 hover:shadow-2xl"
          style={{ 
            right: '-70px',
            bottom: '-70px',
            background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
            border: '3px solid rgba(102, 126, 234, 0.2)',
          }}
        >
          <MessageCircle size={24} className="text-gray-700" />
          <div className="absolute -bottom-10 left-1/2 transform -translate-x-1/2 px-3 py-1 bg-black/90 text-white text-xs rounded-lg font-medium">
            Historias
          </div>
        </button>

        {/* Botón cerrar - Posición superior derecha */}
        <button
          onClick={onClose}
          className="absolute w-10 h-10 bg-red-500 hover:bg-red-600 rounded-full flex items-center justify-center shadow-lg transition-all duration-200 hover:scale-105"
          style={{
            right: '-50px',
            top: '-50px',
          }}
        >
          <X size={18} className="text-white" />
        </button>

        {/* Líneas conectoras sutiles (opcional, para el efecto visual) */}
        <div 
          className="absolute w-0.5 h-16 bg-gradient-to-b from-white/30 to-transparent"
          style={{
            left: '-35px',
            top: '-35px',
            transform: 'rotate(-45deg)',
          }}
        />
        <div 
          className="absolute w-0.5 h-16 bg-gradient-to-b from-white/30 to-transparent"
          style={{
            right: '-35px',
            bottom: '-35px',
            transform: 'rotate(135deg)',
          }}
        />
      </div>

      {/* Instrucciones mejoradas */}
      <div className="absolute bottom-16 left-1/2 transform -translate-x-1/2 px-6 py-3 bg-black/90 text-white text-sm rounded-xl font-medium">
        ✨ Selecciona una acción rápida
      </div>
    </div>
  );
};

export default QuickActionsMenu;
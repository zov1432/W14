import React, { useState, useCallback, useRef, useEffect } from 'react';
import CustomLogo from './CustomLogo';
import QuickActionsMenu from './QuickActionsMenu';
import { useToast } from '../hooks/use-toast';

const LogoWithQuickActions = ({ size = 24, className = "", enableQuickActions = true }) => {
  const [showQuickActions, setShowQuickActions] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const { toast } = useToast();
  const logoRef = useRef(null);
  const timeoutRef = useRef(null);
  const startTimeRef = useRef(0);

  console.log('🎯 LogoWithQuickActions render - showQuickActions:', showQuickActions, 'isPressed:', isPressed);

  const handleLongPress = useCallback(() => {
    if (!enableQuickActions) {
      console.log('🎯 Long press detected but quick actions disabled');
      return;
    }
    
    console.log('🎯 Long press detected - showing quick actions menu');
    console.log('🎯 Current showQuickActions state:', showQuickActions);
    setShowQuickActions(true);
    setIsPressed(false);
    console.log('🎯 setShowQuickActions(true) called');
    
    // Haptic feedback si está disponible
    if (navigator.vibrate) {
      navigator.vibrate(50);
    }
    
    toast({
      title: "🚀 Menú de acciones rápidas",
      description: "Selecciona una acción",
      duration: 2000,
    });
  }, [toast, showQuickActions, enableQuickActions]);

  const handleShortPress = useCallback(() => {
    console.log('👆 Short press detected - no action (regular click)');
    // Para un click corto, no hacemos nada especial
    // Esto permite que el logo siga siendo clickeable para otras funcionalidades si se necesitan
  }, []);

  const handleCloseMenu = useCallback(() => {
    console.log('✖️ Closing quick actions menu');
    setShowQuickActions(false);
  }, []);

  const handleActionSelect = useCallback((actionType) => {
    console.log('🎯 Quick action selected:', actionType);
    
    switch (actionType) {
      case 'search':
        // Aquí se puede implementar navegación a página de búsqueda
        console.log('🔍 Navigating to search...');
        break;
      case 'stories':
        // Aquí se puede implementar navegación a historias
        console.log('📸 Navigating to stories...');
        break;
      default:
        console.log('❓ Unknown action:', actionType);
    }
  }, []);

  // Implementación directa del long press sin hook
  useEffect(() => {
    const element = logoRef.current;
    if (!element) return;

    const handleMouseDown = (e) => {
      console.log('📱 DIRECT: Mouse down detected');
      setIsPressed(true);
      startTimeRef.current = Date.now();
      
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      
      timeoutRef.current = setTimeout(() => {
        console.log('📱 DIRECT: Long press timeout reached!');
        handleLongPress();
      }, 600);
    };

    const handleMouseUp = (e) => {
      console.log('📱 DIRECT: Mouse up detected');
      const duration = Date.now() - startTimeRef.current;
      console.log('📱 DIRECT: Press duration:', duration, 'ms');
      
      setIsPressed(false);
      
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
      
      if (duration < 600) {
        handleShortPress();
      }
    };

    const handleMouseLeave = (e) => {
      console.log('📱 DIRECT: Mouse leave detected');
      setIsPressed(false);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    };

    const handleTouchStart = (e) => {
      console.log('📱 DIRECT: Touch start detected');
      e.preventDefault();
      setIsPressed(true);
      startTimeRef.current = Date.now();
      
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      
      timeoutRef.current = setTimeout(() => {
        console.log('📱 DIRECT: Long press timeout reached via touch!');
        handleLongPress();
      }, 600);
    };

    const handleTouchEnd = (e) => {
      console.log('📱 DIRECT: Touch end detected');
      const duration = Date.now() - startTimeRef.current;
      console.log('📱 DIRECT: Touch duration:', duration, 'ms');
      
      setIsPressed(false);
      
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
      
      if (duration < 600) {
        handleShortPress();
      }
    };

    // Agregar event listeners directamente
    element.addEventListener('mousedown', handleMouseDown);
    element.addEventListener('mouseup', handleMouseUp);
    element.addEventListener('mouseleave', handleMouseLeave);
    element.addEventListener('touchstart', handleTouchStart, { passive: false });
    element.addEventListener('touchend', handleTouchEnd);

    return () => {
      element.removeEventListener('mousedown', handleMouseDown);
      element.removeEventListener('mouseup', handleMouseUp);
      element.removeEventListener('mouseleave', handleMouseLeave);
      element.removeEventListener('touchstart', handleTouchStart);
      element.removeEventListener('touchend', handleTouchEnd);
      
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [handleLongPress, handleShortPress]);

  return (
    <>
      <div
        ref={logoRef}
        className={`${className} flex items-center justify-center cursor-pointer select-none transition-all duration-200 ${
          isPressed ? 'scale-95' : 'hover:scale-105'
        }`}
        style={{ 
          width: `${size}px`, 
          height: `${size}px`,
          userSelect: 'none',
          WebkitUserSelect: 'none',
          WebkitTouchCallout: 'none',
          WebkitTapHighlightColor: 'transparent',
          touchAction: 'none', // Importante para React 19 y pointer events
        }}
        title={enableQuickActions ? "Mantén presionado para acciones rápidas" : "Logo"}
      >
        <CustomLogo 
          size={size} 
          className={`transition-all duration-200 ${
            isPressed ? 'brightness-75' : ''
          }`} 
        />
        
        {/* Indicador visual de carga durante long press */}
        {isPressed && (
          <div 
            className="absolute inset-0 border-2 border-blue-400 rounded-full"
            style={{
              animation: 'pulse 0.6s ease-out infinite'
            }}
          />
        )}
      </div>

      {/* Menú de acciones rápidas */}
      {enableQuickActions && (
        <QuickActionsMenu 
          isVisible={showQuickActions}
          onClose={handleCloseMenu}
          onActionSelect={handleActionSelect}
        />
      )}
    </>
  );
};

export default LogoWithQuickActions;
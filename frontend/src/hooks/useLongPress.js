import { useCallback, useRef, useEffect } from 'react';

const useLongPress = (onLongPress, onShortPress, delay = 500) => {
  const timeout = useRef();
  const preventClick = useRef(false);
  const isPointerDown = useRef(false);
  const touchStarted = useRef(false);
  const startTime = useRef(0);

  const start = useCallback((event) => {
    console.log('🔄 Long press start detected:', event.type, 'at', Date.now());
    
    // Evitar múltiples inicios simultáneos (touch + mouse en React 19)
    if (event.type === 'touchstart') {
      touchStarted.current = true;
    } else if (event.type === 'mousedown' && touchStarted.current) {
      // Si ya hubo touchstart, ignorar mousedown para evitar duplicados
      console.log('🚫 Ignoring mousedown after touchstart');
      return;
    }
    
    // Limpiar timeout previo
    if (timeout.current) {
      clearTimeout(timeout.current);
    }

    preventClick.current = false;
    isPointerDown.current = true;
    startTime.current = Date.now();

    timeout.current = setTimeout(() => {
      console.log('🎯 TIMEOUT REACHED - checking if pointer is still down:', isPointerDown.current);
      if (isPointerDown.current) {
        console.log('🎯 Long press threshold reached - calling onLongPress');
        try {
          onLongPress(event);
          preventClick.current = true;
          console.log('🎯 onLongPress callback executed successfully');
        } catch (error) {
          console.error('❌ Error in onLongPress callback:', error);
        }
      } else {
        console.log('❌ Pointer not down anymore, cancelling long press');
      }
    }, delay);
  }, [onLongPress, delay]);

  const clear = useCallback((event) => {
    console.log('🔄 Long press clear detected:', event.type, 'at', Date.now());
    
    const duration = Date.now() - startTime.current;
    console.log('⏱️ Press duration:', duration, 'ms');
    
    isPointerDown.current = false;
    
    // Reset touchStarted después de un breve delay para evitar conflictos
    if (event.type === 'touchend' || event.type === 'touchcancel') {
      setTimeout(() => {
        console.log('🔄 Resetting touchStarted flag');
        touchStarted.current = false;
      }, 100);
    }
    
    if (timeout.current) {
      clearTimeout(timeout.current);
      timeout.current = null;
    }

    // Si no fue un long press y hay callback para short press
    if (!preventClick.current && onShortPress && duration < delay && event.type !== 'mouseleave') {
      console.log('👆 Short press detected - calling onShortPress');
      try {
        onShortPress(event);
      } catch (error) {
        console.error('❌ Error in onShortPress callback:', error);
      }
    }

    // Reset del flag
    setTimeout(() => {
      preventClick.current = false;
    }, 100);
  }, [onShortPress, delay]);

  const cancel = useCallback((event) => {
    console.log('❌ Long press cancelled:', event?.type);
    
    isPointerDown.current = false;
    touchStarted.current = false;
    
    if (timeout.current) {
      clearTimeout(timeout.current);
      timeout.current = null;
    }
    preventClick.current = false;
  }, []);

  // Cleanup al desmontar el componente
  useEffect(() => {
    return () => {
      if (timeout.current) {
        clearTimeout(timeout.current);
      }
    };
  }, []);

  return {
    // Eventos principales con manejo explícito
    onMouseDown: useCallback((event) => {
      console.log('🖱️ onMouseDown triggered');
      // Prevenir comportamiento por defecto de manera explícita
      if (event && typeof event.preventDefault === 'function') {
        event.preventDefault();
      }
      if (event && typeof event.stopPropagation === 'function') {
        event.stopPropagation();
      }
      start(event);
    }, [start]),
    
    onMouseUp: useCallback((event) => {
      console.log('🖱️ onMouseUp triggered');
      clear(event);
    }, [clear]),
    
    onMouseLeave: useCallback((event) => {
      console.log('🖱️ onMouseLeave triggered');
      cancel(event);
    }, [cancel]),
    
    onTouchStart: useCallback((event) => {
      console.log('👆 onTouchStart triggered');
      // Prevenir comportamiento por defecto de manera explícita
      if (event && typeof event.preventDefault === 'function') {
        event.preventDefault();
      }
      if (event && typeof event.stopPropagation === 'function') {
        event.stopPropagation();
      }
      start(event);
    }, [start]),
    
    onTouchEnd: useCallback((event) => {
      console.log('👆 onTouchEnd triggered');
      clear(event);
    }, [clear]),
    
    onTouchCancel: useCallback((event) => {
      console.log('👆 onTouchCancel triggered');
      cancel(event);
    }, [cancel]),
    
    onClick: useCallback((event) => {
      console.log('🖱️ onClick triggered, preventClick:', preventClick.current);
      if (preventClick.current) {
        console.log('🚫 Preventing click after long press');
        if (event && typeof event.preventDefault === 'function') {
          event.preventDefault();
        }
        if (event && typeof event.stopPropagation === 'function') {
          event.stopPropagation();
        }
      }
    }, [])
  };
};

export default useLongPress;
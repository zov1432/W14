import { useCallback, useRef, useEffect } from 'react';

const useLongPress = (onLongPress, onShortPress, delay = 500) => {
  const timeout = useRef();
  const preventClick = useRef(false);
  const startTime = useRef(0);

  const start = useCallback((event) => {
    console.log('🔄 HOOK: Long press start detected:', event.type, 'at', Date.now());
    
    // Limpiar timeout previo
    if (timeout.current) {
      clearTimeout(timeout.current);
    }

    preventClick.current = false;
    startTime.current = Date.now();

    timeout.current = setTimeout(() => {
      console.log('🎯 HOOK: Long press timeout reached - calling onLongPress');
      try {
        onLongPress(event);
        preventClick.current = true;
        console.log('🎯 HOOK: onLongPress callback executed successfully');
      } catch (error) {
        console.error('❌ HOOK: Error in onLongPress callback:', error);
      }
    }, delay);
    
    console.log('🔄 HOOK: Timeout set for', delay, 'ms');
  }, [onLongPress, delay]);

  const clear = useCallback((event) => {
    console.log('🔄 HOOK: Long press clear detected:', event.type, 'at', Date.now());
    
    const duration = Date.now() - startTime.current;
    console.log('⏱️ HOOK: Press duration:', duration, 'ms');
    
    if (timeout.current) {
      clearTimeout(timeout.current);
      timeout.current = null;
      console.log('🔄 HOOK: Timeout cleared');
    }

    // Si no fue un long press y hay callback para short press
    if (!preventClick.current && onShortPress && duration < delay && event.type !== 'mouseleave') {
      console.log('👆 HOOK: Short press detected - calling onShortPress');
      try {
        onShortPress(event);
      } catch (error) {
        console.error('❌ HOOK: Error in onShortPress callback:', error);
      }
    }

    // Reset del flag
    setTimeout(() => {
      preventClick.current = false;
    }, 100);
  }, [onShortPress, delay]);

  const cancel = useCallback((event) => {
    console.log('❌ HOOK: Long press cancelled:', event?.type);
    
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
    onMouseDown: useCallback((event) => {
      console.log('🖱️ HOOK: onMouseDown triggered');
      start(event);
    }, [start]),
    
    onMouseUp: useCallback((event) => {
      console.log('🖱️ HOOK: onMouseUp triggered');
      clear(event);
    }, [clear]),
    
    onMouseLeave: useCallback((event) => {
      console.log('🖱️ HOOK: onMouseLeave triggered');
      cancel(event);
    }, [cancel]),
    
    onTouchStart: useCallback((event) => {
      console.log('👆 HOOK: onTouchStart triggered');
      start(event);
    }, [start]),
    
    onTouchEnd: useCallback((event) => {
      console.log('👆 HOOK: onTouchEnd triggered');
      clear(event);
    }, [clear]),
    
    onTouchCancel: useCallback((event) => {
      console.log('👆 HOOK: onTouchCancel triggered');
      cancel(event);
    }, [cancel]),
    
    onClick: useCallback((event) => {
      console.log('🖱️ HOOK: onClick triggered, preventClick:', preventClick.current);
      if (preventClick.current) {
        console.log('🚫 HOOK: Preventing click after long press');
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
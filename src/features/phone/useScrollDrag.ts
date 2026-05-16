import React, { useRef, useCallback, useEffect } from "react";

export function useScrollDrag(direction: "vertical" | "horizontal" | "both" = "vertical") {
  const ref = useRef<HTMLDivElement>(null);
  const isDown = useRef(false);
  const isTouch = useRef(false);
  const lastX = useRef(0);
  const lastY = useRef(0);
  const hasMoved = useRef(false);
  const startX = useRef(0);
  const startY = useRef(0);

  const startDragging = useCallback((clientX: number, clientY: number, pointerType: string) => {
    isDown.current = true;
    isTouch.current = pointerType === "touch" || pointerType === "pen";
    hasMoved.current = false;
    startX.current = clientX;
    startY.current = clientY;
    lastX.current = clientX;
    lastY.current = clientY;
    if (ref.current && !isTouch.current) {
      ref.current.classList.add("cursor-grabbing");
    }
  }, []);

  const stopDragging = useCallback(() => {
    isDown.current = false;
    if (ref.current) {
      ref.current.classList.remove("cursor-grabbing");
    }
  }, []);

  const updateScroll = useCallback((clientX: number, clientY: number) => {
    if (!isDown.current || !ref.current) return;

    const deltaX = clientX - lastX.current;
    const deltaY = clientY - lastY.current;
    
    const totalDistX = Math.abs(clientX - startX.current);
    const totalDistY = Math.abs(clientY - startY.current);

    // Movement threshold to distinguish between a tap/click and a drag
    if (totalDistX > 10 || totalDistY > 10) {
      hasMoved.current = true;
    }

    // Only perform manual scroll for mouse
    // If it is touch, the browser handles it natively via touch-action property
    if (hasMoved.current && !isTouch.current) {
      if (direction === "horizontal" || direction === "both") {
        ref.current.scrollLeft -= deltaX;
      }
      if (direction === "vertical" || direction === "both") {
        ref.current.scrollTop -= deltaY;
      }
    }

    lastX.current = clientX;
    lastY.current = clientY;
  }, [direction]);

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    startDragging(e.clientX, e.clientY, e.pointerType);
  };

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      if (isDown.current) {
        updateScroll(e.clientX, e.clientY);
      }
    };

    const handlePointerUp = () => {
      if (isDown.current) {
        const moved = hasMoved.current;
        stopDragging();
        if (moved) {
          hasMoved.current = true;
          setTimeout(() => {
            hasMoved.current = false;
          }, 150);
        }
      }
    };

    const handlePointerCancel = () => {
      stopDragging();
      hasMoved.current = false;
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerCancel);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerCancel);
    };
  }, [updateScroll, stopDragging]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const handleClick = (e: MouseEvent) => {
      if (hasMoved.current) {
        e.preventDefault();
        e.stopPropagation();
      }
    };

    el.addEventListener("click", handleClick, { capture: true });
    return () => el.removeEventListener("click", handleClick, { capture: true });
  }, []);

  const touchAction = direction === "vertical" ? "pan-y" : direction === "horizontal" ? "pan-x" : "none";

  return {
    ref,
    props: {
      onPointerDown,
      style: { 
        touchAction,
        cursor: "grab",
        userSelect: "none",
        WebkitUserSelect: "none"
      } as React.CSSProperties,
    }
  };
}

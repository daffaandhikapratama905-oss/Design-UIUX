import { useRef, useState, useCallback, useEffect } from 'react';
import type { RefObject, TouchEvent } from 'react';

interface UseCarouselGestureOptions {
  onNext: () => void;
  onPrev: () => void;
  wheelCooldownMs?: number;
  swipeThresholdPx?: number;
}

export function useCarouselGesture(
  containerRef: RefObject<HTMLElement | null>,
  {
    onNext,
    onPrev,
    wheelCooldownMs = 350,
    swipeThresholdPx = 42,
  }: UseCarouselGestureOptions
) {
  const [dragOffsetX, setDragOffsetX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const lastWheelTimeRef = useRef(0);
  const touchStartXRef = useRef(0);
  const touchStartYRef = useRef(0);
  const isHorizontalSwipeRef = useRef<boolean | null>(null);

  const handleWheelGesture = useCallback(
    (e: WheelEvent) => {
      const primaryDelta =
        Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (Math.abs(primaryDelta) < 8) return;

      e.preventDefault();

      const now = performance.now();
      if (now - lastWheelTimeRef.current < wheelCooldownMs) return;
      lastWheelTimeRef.current = now;

      if (primaryDelta > 0) {
        onNext();
      } else {
        onPrev();
      }
    },
    [onNext, onPrev, wheelCooldownMs]
  );

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    el.addEventListener('wheel', handleWheelGesture, { passive: false });
    return () => el.removeEventListener('wheel', handleWheelGesture);
  }, [containerRef, handleWheelGesture]);

  const onTouchStart = useCallback((e: TouchEvent<HTMLElement>) => {
    if (e.touches.length !== 1) return;
    const touch = e.touches[0];
    touchStartXRef.current = touch.clientX;
    touchStartYRef.current = touch.clientY;
    isHorizontalSwipeRef.current = null;
    setIsDragging(true);
    setDragOffsetX(0);
  }, []);

  const onTouchMove = useCallback((e: TouchEvent<HTMLElement>) => {
    if (e.touches.length !== 1) return;
    const touch = e.touches[0];
    const deltaX = touch.clientX - touchStartXRef.current;
    const deltaY = touch.clientY - touchStartYRef.current;

    if (isHorizontalSwipeRef.current === null) {
      if (Math.abs(deltaX) > 6 || Math.abs(deltaY) > 6) {
        isHorizontalSwipeRef.current = Math.abs(deltaX) > Math.abs(deltaY);
      }
    }

    if (isHorizontalSwipeRef.current) {
      setDragOffsetX(deltaX * 0.45);
    }
  }, []);

  const onTouchEnd = useCallback(() => {
    if (isHorizontalSwipeRef.current) {
      if (dragOffsetX <= -swipeThresholdPx * 0.45) {
        onNext();
      } else if (dragOffsetX >= swipeThresholdPx * 0.45) {
        onPrev();
      }
    }

    isHorizontalSwipeRef.current = null;
    setIsDragging(false);
    setDragOffsetX(0);
  }, [dragOffsetX, onNext, onPrev, swipeThresholdPx]);

  return {
    dragOffsetX,
    isDragging,
    handleTouchGesture: {
      onTouchStart,
      onTouchMove,
      onTouchEnd,
      onTouchCancel: onTouchEnd,
    },
  };
}
import { useRef } from 'react';
import { PanResponder, GestureResponderEvent, PanResponderGestureState } from 'react-native';

interface SwipeConfig {
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
  rangeOffset?: number;
}

export const useSwipe = ({ onSwipeLeft, onSwipeRight, rangeOffset = 4 }: SwipeConfig) => {
  const firstTouch = useRef(0);

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: (_, gestureState) => {
        const { dx, dy } = gestureState;
        return Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 10;
      },
      onPanResponderRelease: (_, gestureState) => {
        const { dx } = gestureState;
        if (dx > 50) {
          onSwipeRight && onSwipeRight();
        } else if (dx < -50) {
          onSwipeLeft && onSwipeLeft();
        }
      },
    })
  ).current;

  return panResponder;
};

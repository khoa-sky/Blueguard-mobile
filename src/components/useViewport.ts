import { useCallback, useState } from 'react';
import { useWindowDimensions, type LayoutChangeEvent } from 'react-native';

// Expo Go can report a window smaller than the mounted edge-to-edge view.
export function useViewport() {
  const window = useWindowDimensions();
  const [size, setSize] = useState<{ width: number; height: number }>();
  const onLayout = useCallback(({ nativeEvent }: LayoutChangeEvent) => {
    const { width, height } = nativeEvent.layout;
    if (width && height) setSize({ width, height });
  }, []);
  return { ...(size ?? window), onLayout };
}

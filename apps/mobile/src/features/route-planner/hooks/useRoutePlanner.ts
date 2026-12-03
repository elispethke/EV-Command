import { useCallback, useRef, useState } from 'react';
import MapView from 'react-native-maps';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useGoBack } from '@/shared/hooks';
import { route, routePath } from '@/features/route-planner/data/route';
import { useRouteReveal } from './useRouteReveal';

export function useRoutePlanner() {
  const goBack = useGoBack();
  const insets = useSafeAreaInsets();
  const mapRef = useRef<MapView>(null);
  const [swapped, setSwapped] = useState(false);
  const [runKey, setRunKey] = useState(0);
  const count = useRouteReveal(routePath.length, runKey);

  const fit = useCallback(() => {
    mapRef.current?.fitToCoordinates(routePath, {
      edgePadding: { top: insets.top + 150, bottom: 330, left: 40, right: 40 },
      animated: true,
    });
  }, [insets.top]);

  const swap = () => {
    setSwapped(v => !v);
    setRunKey(k => k + 1);
  };
  const plan = () => {
    fit();
    setRunKey(k => k + 1);
  };

  return {
    goBack,
    mapRef,
    fit,
    swap,
    plan,
    count,
    origin: swapped ? route.destination : route.origin,
    destinationLabel: swapped ? route.origin : route.destination,
  };
}

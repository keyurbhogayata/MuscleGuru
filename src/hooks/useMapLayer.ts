import { useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { STANDARD_BODY_MAP } from '../data/body-map/standard';
import type { BodyMapLayerSpec, MapZoomRegion, MuscleMapLayer } from '../types/exercise';

const STORAGE_KEY = 'muscleguru_map_layer';
const AVAILABLE_LAYERS = new Set<MuscleMapLayer>(['standard', 'intermediate', 'detailed']);
const VALID_ZOOMS = new Set<MapZoomRegion>(['full', 'upper', 'core', 'legs']);
const LAYER_CACHE = new Map<MuscleMapLayer, BodyMapLayerSpec>([
  ['standard', STANDARD_BODY_MAP],
]);

function isAvailableLayer(val: string | null): val is MuscleMapLayer {
  return val !== null && AVAILABLE_LAYERS.has(val as MuscleMapLayer);
}

function isMapZoomRegion(val: string | null): val is MapZoomRegion {
  return val !== null && VALID_ZOOMS.has(val as MapZoomRegion);
}

function loadLayerSpec(layer: MuscleMapLayer): Promise<BodyMapLayerSpec> {
  switch (layer) {
    case 'intermediate':
      return import('../data/body-map/intermediate').then((m) => m.INTERMEDIATE_BODY_MAP);
    case 'detailed':
      return import('../data/body-map/detailed').then((m) => m.DETAILED_BODY_MAP);
    case 'standard':
      return Promise.resolve(STANDARD_BODY_MAP);
  }
}

function readStoredLayer(): MuscleMapLayer {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (isAvailableLayer(saved)) {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted browsing contexts
  }
  return 'standard';
}

export function useMapLayer(): [MuscleMapLayer, (next: MuscleMapLayer) => void] {
  const [searchParams, setSearchParams] = useSearchParams();
  const [storedLayer, setStoredLayer] = useState<MuscleMapLayer>(readStoredLayer);
  const urlLayer = searchParams.get('layer');
  const layer: MuscleMapLayer = isAvailableLayer(urlLayer) ? urlLayer : storedLayer;

  const setLayer = useCallback(
    (next: MuscleMapLayer) => {
      if (!AVAILABLE_LAYERS.has(next)) return;
      setStoredLayer(next);
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Ignore storage write errors
      }
      setSearchParams(
        (prev) => {
          const nextParams = new URLSearchParams(prev);
          if (next === 'standard') {
            nextParams.delete('layer');
            nextParams.delete('zoom');
          } else {
            nextParams.set('layer', next);
          }
          return nextParams;
        },
        { replace: true },
      );
    },
    [setSearchParams],
  );

  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY || event.key === null) {
        setStoredLayer(isAvailableLayer(event.newValue) ? event.newValue : 'standard');
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  return [layer, setLayer];
}

export function useMapZoom(
  mapLayer: MuscleMapLayer,
): [MapZoomRegion, (next: MapZoomRegion) => void] {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlZoom = searchParams.get('zoom');
  const zoom: MapZoomRegion =
    mapLayer === 'standard' ? 'full' : isMapZoomRegion(urlZoom) ? urlZoom : 'full';

  const setZoom = useCallback(
    (next: MapZoomRegion) => {
      if (mapLayer === 'standard' || !VALID_ZOOMS.has(next)) return;
      setSearchParams(
        (prev) => {
          const nextParams = new URLSearchParams(prev);
          if (next === 'full') {
            nextParams.delete('zoom');
          } else {
            nextParams.set('zoom', next);
          }
          return nextParams;
        },
        { replace: true },
      );
    },
    [mapLayer, setSearchParams],
  );

  return [zoom, setZoom];
}

export function useBodyMapLayer(layer: MuscleMapLayer): {
  spec: BodyMapLayerSpec;
  isLoading: boolean;
  error: boolean;
} {
  const isSupported = AVAILABLE_LAYERS.has(layer);
  const cached = LAYER_CACHE.get(layer);
  const [lastLoadedSpec, setLastLoadedSpec] = useState<BodyMapLayerSpec>(
    cached ?? STANDARD_BODY_MAP,
  );
  const [failedLayer, setFailedLayer] = useState<MuscleMapLayer | null>(null);
  const [prevLayer, setPrevLayer] = useState<MuscleMapLayer>(layer);

  if (prevLayer !== layer) {
    setPrevLayer(layer);
    if (failedLayer !== null && failedLayer !== layer) {
      setFailedLayer(null);
    }
  }

  useEffect(() => {
    if (!isSupported || LAYER_CACHE.has(layer) || layer === 'standard') {
      return;
    }

    let cancelled = false;

    loadLayerSpec(layer)
      .then((spec) => {
        LAYER_CACHE.set(layer, spec);
        if (!cancelled) {
          setLastLoadedSpec(spec);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setFailedLayer(layer);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [layer, isSupported]);

  if (!isSupported) {
    return { spec: STANDARD_BODY_MAP, isLoading: false, error: true };
  }

  if (cached) {
    return { spec: cached, isLoading: false, error: false };
  }

  if (failedLayer === layer) {
    return { spec: lastLoadedSpec, isLoading: false, error: true };
  }

  return { spec: lastLoadedSpec, isLoading: true, error: false };
}

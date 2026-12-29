import { useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { STANDARD_BODY_MAP } from '../data/body-map/standard';
import type { BodyMapLayerSpec, MuscleMapLayer } from '../types/exercise';

const STORAGE_KEY = 'muscleguru_map_layer';
const AVAILABLE_LAYERS = new Set<MuscleMapLayer>(['standard', 'intermediate']);
const LAYER_CACHE = new Map<MuscleMapLayer, BodyMapLayerSpec>([
  ['standard', STANDARD_BODY_MAP],
]);

function isAvailableLayer(val: string | null): val is MuscleMapLayer {
  return val !== null && AVAILABLE_LAYERS.has(val as MuscleMapLayer);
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
    if (failedLayer !== null) {
      setFailedLayer(null);
    }
  }

  useEffect(() => {
    if (!isSupported || LAYER_CACHE.has(layer) || layer !== 'intermediate') {
      return;
    }

    let cancelled = false;

    import('../data/body-map/intermediate')
      .then((mod) => {
        LAYER_CACHE.set(layer, mod.INTERMEDIATE_BODY_MAP);
        if (!cancelled) {
          setLastLoadedSpec(mod.INTERMEDIATE_BODY_MAP);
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

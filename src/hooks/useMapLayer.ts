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
  const urlLayer = searchParams.get('layer');

  const [layer, setLayerState] = useState<MuscleMapLayer>(() =>
    isAvailableLayer(urlLayer) ? urlLayer : readStoredLayer(),
  );

  // Sync React state when URL ?layer= changes dynamically (e.g., Back/Forward)
  useEffect(() => {
    setLayerState(isAvailableLayer(urlLayer) ? urlLayer : readStoredLayer());
  }, [urlLayer]);

  const setLayer = useCallback(
    (next: MuscleMapLayer) => {
      if (!AVAILABLE_LAYERS.has(next)) return;
      setLayerState(next);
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
      if (event.key === STORAGE_KEY && isAvailableLayer(event.newValue) && !isAvailableLayer(urlLayer)) {
        setLayerState(event.newValue);
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, [urlLayer]);

  return [layer, setLayer];
}

export function useBodyMapLayer(layer: MuscleMapLayer): {
  spec: BodyMapLayerSpec;
  isLoading: boolean;
} {
  const cached = LAYER_CACHE.get(layer);
  const [lastLoadedSpec, setLastLoadedSpec] = useState<BodyMapLayerSpec>(
    cached ?? STANDARD_BODY_MAP,
  );
  const [failedLayer, setFailedLayer] = useState<MuscleMapLayer | null>(null);

  useEffect(() => {
    const hit = LAYER_CACHE.get(layer);
    if (hit) {
      setLastLoadedSpec(hit);
      setFailedLayer(null);
      return;
    }

    if (layer !== 'intermediate') {
      return;
    }

    let cancelled = false;
    setFailedLayer(null);

    import('../data/body-map/intermediate')
      .then((mod) => {
        LAYER_CACHE.set('intermediate', mod.INTERMEDIATE_BODY_MAP);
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
  }, [layer]);

  if (cached) {
    return { spec: cached, isLoading: false };
  }

  return { spec: lastLoadedSpec, isLoading: failedLayer !== layer };
}

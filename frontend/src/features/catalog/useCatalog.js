import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '@/shared/api/api';
import { products as localProducts } from '@/shared/data/products';
import { FILTER_KEYS, applyFilters, facets, sortProducts, priceBounds } from './catalog';

/**
 * Loads the whole demo catalogue once (a few dozen frames) and filters it in the
 * browser. Filters live in the URL, so a filtered list can be shared and the
 * back button works. `preset` locks a filter (e.g. /sunglasses).
 */
export function useCatalog(preset = {}) {
  const [params, setParams] = useSearchParams();
  const [all, setAll] = useState([]);
  const [status, setStatus] = useState('loading'); // loading | api | offline

  useEffect(() => {
    let alive = true;
    api
      .get('/products?limit=100')
      .then((res) => {
        const data = res.data?.data;
        if (!alive) return;
        if (Array.isArray(data) && data.length) {
          setAll(data);
          setStatus('api');
        } else {
          setAll(localProducts);
          setStatus('offline');
        }
      })
      .catch(() => {
        if (!alive) return;
        // The free API sleeps when idle: show the bundled copy meanwhile.
        setAll(localProducts);
        setStatus('offline');
      });
    return () => {
      alive = false;
    };
  }, []);

  const filters = useMemo(() => {
    const f = {};
    for (const k of FILTER_KEYS) f[k] = params.get(k) || '';
    return { ...f, ...preset };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params, JSON.stringify(preset)]);

  const sort = params.get('sort') || 'featured';

  const setFilter = useCallback(
    (key, value) => {
      setParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          if (value === '' || value == null) next.delete(key);
          else next.set(key, String(value));
          return next;
        },
        { replace: true },
      );
    },
    [setParams],
  );

  // Chips: a second click on the active option clears it.
  const toggleFilter = useCallback(
    (key, value) => setFilter(key, params.get(key) === String(value) ? '' : value),
    [params, setFilter],
  );

  const reset = useCallback(() => {
    setParams((prev) => {
      const next = new URLSearchParams();
      if (prev.get('sort')) next.set('sort', prev.get('sort'));
      return next;
    }, { replace: true });
  }, [setParams]);

  const results = useMemo(() => sortProducts(applyFilters(all, filters), sort), [all, filters, sort]);
  const options = useMemo(() => facets(all, filters), [all, filters]);
  const bounds = useMemo(() => priceBounds(all), [all]);
  const active = FILTER_KEYS.filter((k) => filters[k] && !(k in preset));

  return { all, results, options, filters, sort, setFilter, toggleFilter, reset, active, bounds, status };
}

import { useCallback, useEffect, useState } from 'react';
import { groupAndSortPackages } from './pricingUtils.js';

const PACKAGES_ENDPOINT = 'https://apiadminstaff.vercel.app/api/packages';

/**
 * Fetches live subscription packages with abort cleanup, error handling, and retry support.
 */
export function usePackages() {
  const [grouped, setGrouped] = useState({});
  const [sortedTypes, setSortedTypes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  const retry = useCallback(() => {
    setLoading(true);
    setError('');
    setReloadKey((k) => k + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    fetch(PACKAGES_ENDPOINT, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (!data?.success || !Array.isArray(data.packages)) {
          throw new Error('Dữ liệu bảng giá không hợp lệ');
        }
        const parsed = groupAndSortPackages(data.packages);
        setGrouped(parsed.grouped);
        setSortedTypes(parsed.sortedTypes);
        setError('');
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setError('Không thể tải bảng giá từ máy chủ. Vui lòng thử lại.');
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [reloadKey]);

  return { grouped, sortedTypes, loading, error, retry };
}

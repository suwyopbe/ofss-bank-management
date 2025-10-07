import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

export function useSupabaseData<T>(table: string) {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    loadData();
  }, [table]);

  async function loadData() {
    try {
      setLoading(true);
      const { data: result, error: err } = await supabase.from(table).select('*');

      if (err) throw err;
      if (result) setData(result as T[]);
    } catch (err) {
      setError(err as Error);
      console.error(`Error loading ${table}:`, err);
    } finally {
      setLoading(false);
    }
  }

  return { data, loading, error, refetch: loadData };
}

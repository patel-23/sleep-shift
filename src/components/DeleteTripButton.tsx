'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase-browser';

interface Props {
  tripId: string;
}

export default function DeleteTripButton({ tripId }: Props) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleDelete = async () => {
    if (!confirm('Delete this trip and its plan?')) return;
    setLoading(true);
    setError('');
    const supabase = createClient();
    const { error: deleteError } = await supabase.from('trips').delete().eq('id', tripId);
    if (deleteError) {
      setError('Failed to delete trip');
      setLoading(false);
      return;
    }
    router.refresh();
    setLoading(false);
  };

  return (
    <div className="flex flex-col items-end gap-1">
      <button
        onClick={handleDelete}
        disabled={loading}
        className="text-red-400 hover:text-red-600 text-sm transition-colors disabled:opacity-50"
        title="Delete trip"
      >
        {loading ? '...' : '🗑'}
      </button>
      {error && <span className="text-xs text-red-500">{error}</span>}
    </div>
  );
}

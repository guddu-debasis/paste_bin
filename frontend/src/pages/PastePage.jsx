import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchPaste } from '../api/pasteApi.js';
import Viewer from '../components/Viewer.jsx';

export default function PastePage() {
  const { id } = useParams();
  const [paste, setPaste] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPaste(id)
      .then(setPaste)
      .catch(() => setError('Paste not found or has expired.'))
      .finally(() => setLoading(false));
  }, [id]);

  return (
    <div style={{ maxWidth: '800px', margin: '40px auto', padding: '0 20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1>PasteBin</h1>
        <Link to="/">+ New Paste</Link>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {paste && <Viewer content={paste.content} createdAt={paste.createdAt} />}
    </div>
  );
}

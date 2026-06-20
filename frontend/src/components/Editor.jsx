import { useState } from 'react';
import { createPaste } from '../api/pasteApi.js';

export default function Editor() {
  const [content, setContent] = useState('');
  const [link, setLink] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const handleSubmit = async () => {
    if (!content.trim()) return;
    setLoading(true);
    setError('');
    try {
      const data = await createPaste(content);
      const fullUrl = `${window.location.origin}/p/${data.id}`;
      setLink(fullUrl);
    } catch (err) {
      setError('Failed to create paste. Try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div>
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Paste your text here..."
        rows={16}
        style={{ width: '100%', fontSize: '14px', padding: '12px', boxSizing: 'border-box', resize: 'vertical', fontFamily: 'monospace' }}
      />

      <button onClick={handleSubmit} disabled={loading} style={{ marginTop: '10px' }}>
        {loading ? 'Creating...' : 'Create Paste'}
      </button>

      {error && <p style={{ color: 'red', marginTop: '8px' }}>{error}</p>}

      {link && (
        <div style={{ marginTop: '16px', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <input value={link} readOnly style={{ flex: 1, padding: '8px', fontSize: '14px' }} />
          <button onClick={handleCopy}>{copied ? 'Copied!' : 'Copy'}</button>
        </div>
      )}
    </div>
  );
}

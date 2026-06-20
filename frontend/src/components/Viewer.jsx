export default function Viewer({ content, createdAt }) {
  return (
    <div>
      <p style={{ fontSize: '12px', color: '#888', marginBottom: '8px' }}>
        Created: {new Date(createdAt).toLocaleString()}
      </p>
      <pre style={{
        background: '#f4f4f4',
        padding: '16px',
        borderRadius: '6px',
        overflowX: 'auto',
        fontFamily: 'monospace',
        fontSize: '14px',
        whiteSpace: 'pre-wrap',
        wordBreak: 'break-word',
      }}>
        {content}
      </pre>
    </div>
  );
}

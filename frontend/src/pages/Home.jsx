import Editor from '../components/Editor.jsx';

export default function Home() {
  return (
    <div style={{ maxWidth: '800px', margin: '40px auto', padding: '0 20px' }}>
      <h1 style={{ marginBottom: '20px' }}>PasteBin</h1>
      <Editor />
    </div>
  );
}

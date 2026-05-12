'use client';
import { useState } from 'react';

export default function Dashboard() {
  const [text, setText] = useState('');
  const [result, setResult] = useState('');

  async function analyze() {
    const res = await fetch('/api/analyze', {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({ text })
    });
    const data = await res.json();
    setResult(JSON.stringify(data, null, 2));
  }

  return (
    <main>
      <h1>Dashboard</h1>
      <textarea rows={12} style={{width:'100%'}} value={text} onChange={e=>setText(e.target.value)} />
      <button onClick={analyze}>Analizuj</button>
      <pre>{result}</pre>
    </main>
  );
}

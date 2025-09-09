import React, { useRef, useState } from 'react';
import SignaturePad from 'react-signature-canvas';
import { Document, Page, pdfjs } from 'react-pdf';

pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

export default function DocumentChamber() {
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState('Draft');
  const sigRef = useRef(null);

  return (
    <div style={{ padding: 12 }}>
      <h3>Document Chamber</h3>
      <div style={{ marginBottom: 8 }}>
        <input type="file" accept=".pdf,.doc,.docx,.txt" onChange={(e)=> setFile(e.target.files?.[0] ?? null)} />
        <select value={status} onChange={e => setStatus(e.target.value)} style={{ marginLeft: 8 }}>
          <option>Draft</option>
          <option>In Review</option>
          <option>Signed</option>
        </select>
      </div>

      {file?.type === 'application/pdf' ? (
        <div style={{ border: '1px solid #eee', padding: 8, borderRadius: 8 }}>
          <Document file={file}><Page pageNumber={1} /></Document>
        </div>
      ) : file ? (
        <div style={{ padding: 8, border: '1px solid #eee', borderRadius: 8 }}>{file.name} (preview not available)</div>
      ) : (
        <div style={{ color: '#666', marginBottom: 8 }}>Upload a document to preview.</div>
      )}

      <div style={{ marginTop: 12 }}>
        <div style={{ marginBottom: 6 }}>E-signature (mock)</div>
        <SignaturePad ref={sigRef} canvasProps={{ width: 600, height: 160, className: 'sigPad' }} />
        <div style={{ marginTop: 8 }}>
          <button onClick={() => { setStatus('In Review'); }}>Send for Review</button>
          <button onClick={() => { setStatus('Signed'); }}>Mark Signed</button>
          <button onClick={() => sigRef.current?.clear()}>Clear</button>
        </div>
      </div>

      <div style={{ marginTop: 8, color: '#444' }}>Status: <strong>{status}</strong></div>
    </div>
  );
}
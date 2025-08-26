import React, { useEffect, useRef } from 'react';
import { Html5Qrcode } from 'html5-qrcode';

function App() {
  const qrRef = useRef(null);

  const onScanSuccess = async (decodedText) => {
    console.log("Scanned text:", decodedText);

    const response = await fetch('http://localhost:5000/analyze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content: decodedText })
    });

    const data = await response.json();
    alert("Summary:\n" + data.summary);
  };

  useEffect(() => {
    const scanner = new Html5Qrcode("qr-reader");
    scanner.start(
      { facingMode: "environment" },
      { fps: 10, qrbox: 250 },
      onScanSuccess
    ).catch(err => console.error("Scanner error:", err));

    return () => scanner.stop().catch(() => {});
  }, []);

  return (
    <div style={{ textAlign: 'center' }}>
      <h2>Scan a QR Code</h2>
      <div id="qr-reader" ref={qrRef} style={{ width: '300px', margin: 'auto' }} />
    </div>
  );
}

export default App;

import React, { useState } from 'react';

export default function Wallet() {
  const [balance, setBalance] = useState(5000);
  const [txs, setTxs] = useState([{ id: Date.now(), amount: 500, type: 'Deposit', from: 'Bank', to: 'Wallet', status: 'Success' }]);
  const [form, setForm] = useState({ action: 'Deposit', amount: '', counterparty: '' });

  function submit(e) {
    e.preventDefault();
    const amt = Number(form.amount || 0);
    if (!amt) return alert('Enter amount');
    const id = Date.now();
    if (form.action === 'Deposit') setBalance(b => b + amt);
    if (form.action === 'Withdraw') setBalance(b => Math.max(0, b - amt));
    if (form.action === 'Transfer') setBalance(b => Math.max(0, b - amt));
    setTxs(prev => [{ id, amount: amt, type: form.action, from: 'You', to: form.counterparty || '-', status: 'Success' }, ...prev]);
    setForm({ action: 'Deposit', amount: '', counterparty: '' });
  }

  function simulateFunding() {
    const amt = Number(window.prompt('Funding amount?') || 0);
    if (!amt) return;
    setBalance(b => Math.max(0, b - amt));
    setTxs(prev => [{ id: Date.now(), amount: amt, type: 'Funding Deal', from: 'Investor', to: 'Entrepreneur', status: 'Funded' }, ...prev]);
  }

  return (
    <div style={{ padding: 12 }}>
      <h3>Wallet</h3>
      <div style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>Balance: ${balance.toLocaleString()}</div>
      <form onSubmit={submit} style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        <select value={form.action} onChange={e => setForm(f => ({ ...f, action: e.target.value }))}>
          <option>Deposit</option>
          <option>Withdraw</option>
          <option>Transfer</option>
        </select>
        <input placeholder="Amount" value={form.amount} onChange={e=>setForm(f=>({...f, amount:e.target.value}))} />
        <input placeholder="Counterparty" value={form.counterparty} onChange={e=>setForm(f=>({...f, counterparty:e.target.value}))} />
        <button type="submit">Submit</button>
      </form>

      <div>
        <h4>Transaction history</h4>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead style={{ textAlign: 'left', borderBottom: '1px solid #ddd' }}>
            <tr><th style={{ padding: 6 }}>Type</th><th>Amount</th><th>From</th><th>To</th><th>Status</th></tr>
          </thead>
          <tbody>
            {txs.map(tx => (
              <tr key={tx.id} style={{ borderBottom: '1px solid #f1f1f1' }}>
                <td style={{ padding: 6 }}>{tx.type}</td>
                <td>${tx.amount}</td>
                <td>{tx.from}</td>
                <td>{tx.to}</td>
                <td>{tx.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={{ marginTop: 12 }}>
        <button onClick={simulateFunding}>Simulate Funding Deal</button>
      </div>
    </div>
  );
}
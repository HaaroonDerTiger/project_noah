import React, { useState } from 'react';
import { Download, Printer, Send, Plus, Trash2, QrCode } from 'lucide-react';

const Billing: React.FC = () => {
  const [billData, setBillData] = useState({
    invoiceNumber: 'INV-2026-001',
    date: '2026-03-27',
    creditor: {
      name: 'SwissLog ERP Solutions AG',
      address: 'Bahnhofstrasse 1',
      zipCity: '8001 Zürich'
    },
    debtor: {
      name: 'Müller Logistics GmbH',
      address: 'Industriestrasse 42',
      zipCity: '4051 Basel'
    },
    items: [
      { description: 'Warehouse Management System - Monthly License', quantity: 1, price: 450.00 },
      { description: 'Technical Support (Premium)', quantity: 2, price: 120.00 }
    ],
    currency: 'CHF'
  });

  const total = billData.items.reduce((acc, item) => acc + (item.quantity * item.price), 0);

  return (
    <div className="billing-container">
      <div className="billing-sidebar">
        <div className="card">
          <h3>Invoice Details</h3>
          <div className="form-group">
            <label>Invoice Number</label>
            <input type="text" value={billData.invoiceNumber} readOnly />
          </div>
          <div className="form-group">
            <label>Debtor Name</label>
            <input type="text" value={billData.debtor.name} readOnly />
          </div>
          <div className="form-group">
            <label>Items</label>
            <div className="bill-items-list">
              {billData.items.map((item, i) => (
                <div key={i} className="bill-item-row">
                  <span>{item.description}</span>
                  <span className="price">CHF {item.price.toFixed(2)}</span>
                </div>
              ))}
            </div>
            <button className="secondary-button small"><Plus size={14} /> Add Item</button>
          </div>
          <div className="billing-actions">
            <button className="primary-button full-width"><Download size={18} /> Download PDF</button>
            <button className="secondary-button full-width"><Send size={18} /> Send via Email</button>
          </div>
        </div>
      </div>

      <div className="billing-preview">
        <div className="invoice-paper">
          <div className="invoice-header">
            <div className="creditor-info">
              <strong>{billData.creditor.name}</strong><br />
              {billData.creditor.address}<br />
              {billData.creditor.zipCity}
            </div>
            <div className="invoice-meta">
              <h2>INVOICE</h2>
              <span>No: {billData.invoiceNumber}</span><br />
              <span>Date: {billData.date}</span>
            </div>
          </div>

          <div className="debtor-section">
            <div className="debtor-info">
              <span className="label">Bill To:</span><br />
              <strong>{billData.debtor.name}</strong><br />
              {billData.debtor.address}<br />
              {billData.debtor.zipCity}
            </div>
          </div>

          <table className="preview-table">
            <thead>
              <tr>
                <th>Description</th>
                <th>Qty</th>
                <th>Price</th>
                <th className="text-right">Total</th>
              </tr>
            </thead>
            <tbody>
              {billData.items.map((item, i) => (
                <tr key={i}>
                  <td>{item.description}</td>
                  <td>{item.quantity}</td>
                  <td>{item.price.toFixed(2)}</td>
                  <td className="text-right">{(item.quantity * item.price).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="total-section">
            <div className="total-row">
              <span>Subtotal</span>
              <span>CHF {total.toFixed(2)}</span>
            </div>
            <div className="total-row">
              <span>VAT (8.1%)</span>
              <span>CHF {(total * 0.081).toFixed(2)}</span>
            </div>
            <div className="total-row grand-total">
              <span>Total Amount</span>
              <span>CHF {(total * 1.081).toFixed(2)}</span>
            </div>
          </div>

          {/* Swiss QR-Bill Section */}
          <div className="swiss-qr-bill">
            <div className="receipt">
              <h4>Receipt</h4>
              <div className="qr-info-small">
                <strong>Account / Payable to</strong><br />
                CH00 0000 0000 0000 0000 0<br />
                {billData.creditor.name}<br />
                {billData.creditor.zipCity}
              </div>
              <div className="qr-amount-small">
                <strong>Currency</strong> <strong>Amount</strong><br />
                {billData.currency} {(total * 1.081).toFixed(2)}
              </div>
              <div className="acceptance-point">
                Acceptance point
              </div>
            </div>
            
            <div className="payment-part">
              <div className="qr-left">
                <h4>Payment part</h4>
                <div className="qr-placeholder">
                   <QrCode size={120} strokeWidth={1.5} />
                   <div className="qr-center-cross"></div>
                </div>
                <div className="qr-amount">
                  <div className="amount-box">
                    <strong>Currency</strong><br />{billData.currency}
                  </div>
                  <div className="amount-box">
                    <strong>Amount</strong><br />{(total * 1.081).toFixed(2)}
                  </div>
                </div>
              </div>
              <div className="qr-right">
                <div className="qr-section">
                  <strong>Account / Payable to</strong><br />
                  CH00 0000 0000 0000 0000 0<br />
                  {billData.creditor.name}<br />
                  {billData.creditor.address}, {billData.creditor.zipCity}
                </div>
                <div className="qr-section">
                  <strong>Reference</strong><br />
                  21 00000 00003 13947 14300 09017
                </div>
                <div className="qr-section">
                  <strong>Payable by</strong><br />
                  {billData.debtor.name}<br />
                  {billData.debtor.address}, {billData.debtor.zipCity}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .billing-container {
          display: grid;
          grid-template-columns: 350px 1fr;
          gap: 2rem;
          height: 100%;
        }
        .form-group {
          margin-bottom: 1.5rem;
        }
        .form-group label {
          display: block;
          font-size: 0.75rem;
          color: var(--text-secondary);
          margin-bottom: 0.5rem;
          text-transform: uppercase;
          font-weight: 600;
        }
        .form-group input {
          width: 100%;
          background-color: var(--bg-accent);
          border: 1px solid var(--border-color);
          padding: 0.75rem;
          border-radius: 6px;
          color: var(--text-primary);
        }
        .bill-items-list {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          margin-bottom: 1rem;
        }
        .bill-item-row {
          display: flex;
          justify-content: space-between;
          font-size: 0.875rem;
          color: var(--text-secondary);
          padding: 0.5rem;
          background-color: rgba(255,255,255,0.03);
          border-radius: 4px;
        }
        .bill-item-row .price {
          color: var(--text-primary);
          font-weight: 600;
        }
        .billing-actions {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin-top: 2rem;
        }
        .full-width {
          width: 100%;
          justify-content: center;
        }
        .small {
          padding: 0.4rem 0.8rem;
          font-size: 0.75rem;
        }

        .billing-preview {
          background-color: #2a2a2a;
          padding: 2rem;
          border-radius: 12px;
          overflow-y: auto;
          display: flex;
          justify-content: center;
        }
        .invoice-paper {
          background-color: white;
          color: #1a1a1a;
          width: 210mm;
          min-height: 297mm;
          padding: 20mm;
          box-shadow: 0 10px 30px rgba(0,0,0,0.5);
          display: flex;
          flex-direction: column;
        }
        .invoice-header {
          display: flex;
          justify-content: space-between;
          margin-bottom: 30mm;
        }
        .creditor-info {
          font-size: 10pt;
        }
        .invoice-meta {
          text-align: right;
        }
        .invoice-meta h2 {
          font-size: 24pt;
          margin-bottom: 5mm;
          color: #2e7d32;
        }
        .debtor-section {
          margin-bottom: 20mm;
        }
        .debtor-info {
          font-size: 11pt;
        }
        .label {
          color: #666;
          font-size: 9pt;
        }
        .preview-table {
          width: 100%;
          border-collapse: collapse;
          margin-bottom: 20mm;
        }
        .preview-table th {
          text-align: left;
          border-bottom: 2px solid #eee;
          padding: 10px 5px;
          font-size: 10pt;
          color: #666;
        }
        .preview-table td {
          padding: 15px 5px;
          border-bottom: 1px solid #eee;
          font-size: 11pt;
        }
        .text-right {
          text-align: right;
        }
        .total-section {
          margin-left: auto;
          width: 60mm;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .total-row {
          display: flex;
          justify-content: space-between;
          font-size: 11pt;
        }
        .grand-total {
          margin-top: 10px;
          padding-top: 10px;
          border-top: 2px solid #1a1a1a;
          font-weight: 700;
          font-size: 13pt;
        }

        .swiss-qr-bill {
          margin-top: auto;
          border-top: 1px dashed #999;
          display: grid;
          grid-template-columns: 62mm 1fr;
          height: 105mm;
          font-family: Arial, sans-serif;
          margin-left: -20mm;
          margin-right: -20mm;
          margin-bottom: -20mm;
        }
        .receipt {
          border-right: 1px dashed #999;
          padding: 5mm;
          font-size: 8pt;
        }
        .receipt h4 { margin-bottom: 5mm; }
        .payment-part {
          display: grid;
          grid-template-columns: 50mm 1fr;
          padding: 5mm;
        }
        .qr-placeholder {
          width: 46mm;
          height: 46mm;
          background-color: white;
          border: 1px solid #000;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          margin-bottom: 5mm;
        }
        .qr-center-cross {
          position: absolute;
          width: 7mm;
          height: 7mm;
          background-color: black;
          border: 2px solid white;
          background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20"><rect x="9" y="0" width="2" height="20" fill="white"/><rect x="0" y="9" width="20" height="2" fill="white"/></svg>');
        }
        .qr-section {
          margin-bottom: 4mm;
          font-size: 9pt;
        }
        .amount-box {
          margin-bottom: 3mm;
          font-size: 9pt;
        }
      `}</style>
    </div>
  );
};

export default Billing;

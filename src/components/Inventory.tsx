import React from 'react';
import { MoreHorizontal, Search, Filter, ArrowUpDown, ChevronLeft, ChevronRight } from 'lucide-react';

const inventoryData = [
  { id: 'SKU-001', name: 'Precision Screwdriver Set', category: 'Tools', stock: 124, status: 'In Stock', price: 'CHF 45.00' },
  { id: 'SKU-002', name: 'Ergonomic Office Chair', category: 'Furniture', stock: 12, status: 'Low Stock', price: 'CHF 280.00' },
  { id: 'SKU-003', name: 'Industrial Drill Press', category: 'Machinery', stock: 5, status: 'In Stock', price: 'CHF 1,250.00' },
  { id: 'SKU-004', name: 'Wireless Mouse Pro', category: 'Electronics', stock: 450, status: 'In Stock', price: 'CHF 65.00' },
  { id: 'SKU-005', name: 'LED Desk Lamp', category: 'Furniture', stock: 0, status: 'Out of Stock', price: 'CHF 35.00' },
  { id: 'SKU-006', name: 'Cat6 Ethernet Cable (10m)', category: 'Electronics', stock: 85, status: 'In Stock', price: 'CHF 15.00' },
  { id: 'SKU-007', name: 'Safety Goggles (Anti-fog)', category: 'Safety', stock: 200, status: 'In Stock', price: 'CHF 12.00' },
  { id: 'SKU-008', name: 'Steel Storage Cabinet', category: 'Furniture', stock: 8, status: 'Low Stock', price: 'CHF 420.00' },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'In Stock': return '#2e7d32';
    case 'Low Stock': return '#f97316';
    case 'Out of Stock': return '#ef4444';
    default: return '#a3a8a3';
  }
};

const Inventory: React.FC = () => {
  return (
    <div className="inventory-container">
      <div className="table-actions">
        <div className="search-bar">
          <Search size={18} />
          <input type="text" placeholder="Search inventory..." />
        </div>
        <div className="filters">
          <button className="secondary-button"><Filter size={18} /> Filter</button>
          <button className="secondary-button"><ArrowUpDown size={18} /> Sort</button>
        </div>
      </div>

      <div className="card table-card">
        <table className="inventory-table">
          <thead>
            <tr>
              <th><input type="checkbox" /></th>
              <th>SKU</th>
              <th>Product Name</th>
              <th>Category</th>
              <th>Stock Level</th>
              <th>Status</th>
              <th>Unit Price</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {inventoryData.map((item) => (
              <tr key={item.id}>
                <td><input type="checkbox" /></td>
                <td className="sku">{item.id}</td>
                <td className="name">{item.name}</td>
                <td>{item.category}</td>
                <td>{item.stock} units</td>
                <td>
                  <span className="status-badge" style={{ backgroundColor: `${getStatusColor(item.status)}20`, color: getStatusColor(item.status) }}>
                    {item.status}
                  </span>
                </td>
                <td>{item.price}</td>
                <td><button className="icon-button"><MoreHorizontal size={18} /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
        
        <div className="table-footer">
          <span className="results-count">Showing 1-8 of 42 items</span>
          <div className="pagination">
            <button className="icon-button"><ChevronLeft size={20} /></button>
            <span className="page-number active">1</span>
            <span className="page-number">2</span>
            <span className="page-number">3</span>
            <button className="icon-button"><ChevronRight size={20} /></button>
          </div>
        </div>
      </div>

      <style>{`
        .inventory-container {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        .table-actions {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .search-bar {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          background-color: var(--bg-card);
          border: 1px solid var(--border-color);
          padding: 0.5rem 1rem;
          border-radius: 8px;
          width: 300px;
          color: var(--text-secondary);
        }
        .search-bar input {
          background: none;
          border: none;
          color: var(--text-primary);
          outline: none;
          width: 100%;
        }
        .filters {
          display: flex;
          gap: 0.75rem;
        }
        .secondary-button {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background-color: var(--bg-card);
          border: 1px solid var(--border-color);
          padding: 0.5rem 1rem;
          border-radius: 8px;
          font-size: 0.875rem;
          color: var(--text-secondary);
          transition: all 0.2s;
        }
        .secondary-button:hover {
          background-color: var(--bg-accent);
          color: var(--text-primary);
        }
        .table-card {
          padding: 0;
          overflow: hidden;
        }
        .inventory-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
        }
        .inventory-table th, .inventory-table td {
          padding: 1rem 1.5rem;
          border-bottom: 1px solid var(--border-color);
          font-size: 0.875rem;
        }
        .inventory-table th {
          background-color: #0d120d;
          color: var(--text-secondary);
          font-weight: 600;
          text-transform: uppercase;
          font-size: 0.75rem;
          letter-spacing: 0.05em;
        }
        .inventory-table tr:hover {
          background-color: rgba(255, 255, 255, 0.02);
        }
        .sku {
          font-family: monospace;
          color: var(--accent-light);
        }
        .name {
          font-weight: 500;
        }
        .status-badge {
          padding: 0.25rem 0.75rem;
          border-radius: 20px;
          font-size: 0.75rem;
          font-weight: 600;
        }
        .table-footer {
          padding: 1rem 1.5rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          color: var(--text-secondary);
          font-size: 0.875rem;
        }
        .pagination {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .page-number {
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 6px;
          cursor: pointer;
        }
        .page-number.active {
          background-color: var(--accent-color);
          color: white;
        }
      `}</style>
    </div>
  );
};

export default Inventory;

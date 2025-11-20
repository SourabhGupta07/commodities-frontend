import React, { useEffect, useState } from 'react';
import { getProducts } from '../services/productService';
import { Product } from '../types/product';

const DashboardPage: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    (async () => {
      const data = await getProducts();
      setProducts(data);
    })();
  }, []);

  const totalProducts = products.length;
  const outOfStock = products.filter((p) => p.status === 'OUT_OF_STOCK').length;
  const totalStock = products.reduce((sum, p) => sum + p.stock, 0);
  const totalValue = products.reduce((sum, p) => sum + p.price * p.stock, 0);

  return (
    <div>
      <h2>Dashboard</h2>
      <p style={{ fontSize: '0.85rem', opacity: 0.7 }}>
        Visible only to <strong>Managers</strong>. Shows overall commodities health.
      </p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
          gap: '1rem',
          marginTop: '1rem',
        }}
      >
        <StatCard label="Total products" value={totalProducts} />
        <StatCard label="Total stock units" value={totalStock} />
        <StatCard label="Out of stock items" value={outOfStock} />
        <StatCard label="Estimated inventory value" value={`₹${totalValue}`} />
      </div>
    </div>
  );
};

const StatCard: React.FC<{ label: string; value: number | string }> = ({ label, value }) => (
  <div
    style={{
      padding: '1rem',
      borderRadius: '0.75rem',
      backgroundColor: 'var(--card-bg)',
      boxShadow: '0 8px 20px rgba(0,0,0,0.05)',
    }}
  >
    <div style={{ fontSize: '0.8rem', opacity: 0.7 }}>{label}</div>
    <div style={{ fontSize: '1.3rem', fontWeight: 600, marginTop: '0.35rem' }}>{value}</div>
  </div>
);

export default DashboardPage;

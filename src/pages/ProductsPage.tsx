import React, { useEffect, useState } from 'react';
import { getProducts, addProduct, updateProduct } from '../services/productService';
import { Product } from '../types/product';
import { useAuth } from '../context/AuthContext';

const emptyForm: Omit<Product, 'id'> = {
  name: '',
  category: '',
  price: 0,
  stock: 0,
  status: 'IN_STOCK',
};

const ProductsPage: React.FC = () => {
  const { user } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState<Omit<Product, 'id'>>(emptyForm);
  const [editingId, setEditingId] = useState<number | null>(null);

  const canEdit = !!user; // both roles can add/edit as per requirements

  useEffect(() => {
    (async () => {
      const data = await getProducts();
      setProducts(data);
      setLoading(false);
    })();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name.trim()) return;

    if (editingId) {
      const updated: Product = { ...form, id: editingId };
      const saved = await updateProduct(updated);
      setProducts((prev) => prev.map((p) => (p.id === saved.id ? saved : p)));
    } else {
      const saved = await addProduct(form);
      setProducts((prev) => [...prev, saved]);
    }

    setForm(emptyForm);
    setEditingId(null);
  };

  const startEdit = (product: Product) => {
    setEditingId(product.id);
    setForm({
      name: product.name,
      category: product.category,
      price: product.price,
      stock: product.stock,
      status: product.status,
    });
  };

  if (loading) return <div>Loading products…</div>;

  return (
    <div>
      <h2>Products</h2>
      <p style={{ fontSize: '0.85rem', opacity: 0.7 }}>
        Both <strong>Managers</strong> and <strong>Store Keepers</strong> can view and update inventory.
      </p>

      <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1rem' }}>
        <thead>
          <tr>
            <th align="left">Name</th>
            <th align="left">Category</th>
            <th align="right">Price</th>
            <th align="right">Stock</th>
            <th align="left">Status</th>
            {canEdit && <th align="left">Actions</th>}
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td>{p.name}</td>
              <td>{p.category}</td>
              <td align="right">₹{p.price}</td>
              <td align="right">{p.stock}</td>
              <td>{p.status === 'IN_STOCK' ? 'In stock' : 'Out of stock'}</td>
              {canEdit && (
                <td>
                  <button className="button" onClick={() => startEdit(p)}>
                    Edit
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>

      {canEdit && (
        <form
          onSubmit={handleSubmit}
          style={{
            marginTop: '1.5rem',
            padding: '1rem',
            borderRadius: '0.75rem',
            backgroundColor: 'var(--card-bg)',
          }}
        >
          <h3>{editingId ? 'Edit product' : 'Add product'}</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
            <input
              placeholder="Name"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            />
            <input
              placeholder="Category"
              value={form.category}
              onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
            />
            <input
              type="number"
              placeholder="Price"
              value={form.price}
              onChange={(e) => setForm((f) => ({ ...f, price: Number(e.target.value) }))}
            />
            <input
              type="number"
              placeholder="Stock"
              value={form.stock}
              onChange={(e) => setForm((f) => ({ ...f, stock: Number(e.target.value) }))}
            />
            <select
              value={form.status}
              onChange={(e) =>
                setForm((f) => ({ ...f, status: e.target.value as 'IN_STOCK' | 'OUT_OF_STOCK' }))
              }
            >
              <option value="IN_STOCK">In stock</option>
              <option value="OUT_OF_STOCK">Out of stock</option>
            </select>
          </div>
          <button type="submit" className="button" style={{ marginTop: '0.75rem' }}>
            {editingId ? 'Save changes' : 'Add product'}
          </button>
        </form>
      )}
    </div>
  );
};

export default ProductsPage;

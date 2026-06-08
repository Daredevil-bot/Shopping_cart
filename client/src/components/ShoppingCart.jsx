import React, { useState, useEffect } from "react";
import AddItemForm from "./AddItemForm";
import styles from "./ShoppingCart.module.css";

const API = "/api/items";

function ShoppingCart() {
  const [items, setItems] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // fetch items on mount
  useEffect(() => {
    fetchItems();
  }, []);

  async function fetchItems() {
    try {
      const res = await fetch(API);
      const data = await res.json();
      setItems(data);
    } catch (err) {
      setError("Could not load items. Is the server running?");
    } finally {
      setLoading(false);
    }
  }

  async function handleAddItem(formData) {
    try {
      const res = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const newItem = await res.json();
      if (!res.ok) return setError(newItem.error);
      setItems((prev) => [...prev, newItem]);
      setShowForm(false);
    } catch {
      setError("Failed to add item.");
    }
  }

  async function handleEditItem(formData) {
    try {
      const res = await fetch(`${API}/${editingItem.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const updated = await res.json();
      if (!res.ok) return setError(updated.error);
      setItems((prev) =>
        prev.map((item) => (item.id === editingItem.id ? updated : item))
      );
      setEditingItem(null);
    } catch {
      setError("Failed to update item.");
    }
  }

  async function handleRemove(id) {
    try {
      await fetch(`${API}/${id}`, { method: "DELETE" });
      setItems((prev) => prev.filter((item) => item.id !== id));
    } catch {
      setError("Failed to remove item.");
    }
  }

  const total = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        {/* header */}
        <div className={styles.header}>
          <div>
            <h1 className={styles.heading}>Shopping Cart</h1>
            <p className={styles.subtext}>
              {items.length} {items.length === 1 ? "item" : "items"} in your cart
            </p>
          </div>
          <button
            className={styles.addBtn}
            onClick={() => {
              setEditingItem(null);
              setShowForm(true);
            }}
          >
            + Add Item
          </button>
        </div>

        {error && (
          <div className={styles.errorBanner}>
            {error}
            <button onClick={() => setError("")} className={styles.dismissErr}>✕</button>
          </div>
        )}

        {/* items list */}
        <div className={styles.cartBody}>
          {loading ? (
            <p className={styles.emptyMsg}>Loading...</p>
          ) : items.length === 0 ? (
            <p className={styles.emptyMsg}>
              Your cart is empty. Add an item to get started.
            </p>
          ) : (
            <>
              <div className={styles.listHeader}>
                <span>Item</span>
                <span>Price</span>
                <span>Actions</span>
              </div>

              <ul className={styles.itemList}>
                {items.map((item) => (
                  <li key={item.id} className={styles.itemRow}>
                    <span className={styles.itemName}>{item.name}</span>
                    <span className={styles.itemPrice}>
                      ₹{item.price.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                    </span>
                    <div className={styles.itemActions}>
                      <button
                        className={styles.editBtn}
                        onClick={() => {
                          setEditingItem(item);
                          setShowForm(false);
                        }}
                      >
                        Edit
                      </button>
                      <button
                        className={styles.removeBtn}
                        onClick={() => handleRemove(item.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              <div className={styles.totalRow}>
                <span className={styles.totalLabel}>Total</span>
                <span className={styles.totalAmount}>
                  ₹{total.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                </span>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Add form modal */}
      {showForm && (
        <AddItemForm
          onSubmit={handleAddItem}
          onCancel={() => setShowForm(false)}
          editingItem={null}
        />
      )}

      {/* Edit form modal */}
      {editingItem && (
        <AddItemForm
          onSubmit={handleEditItem}
          onCancel={() => setEditingItem(null)}
          editingItem={editingItem}
        />
      )}
    </div>
  );
}

export default ShoppingCart;

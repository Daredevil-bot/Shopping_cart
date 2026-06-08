import React, { useState, useEffect } from "react";
import styles from "./AddItemForm.module.css";

// used both for adding a new item and editing an existing one
function AddItemForm({ onSubmit, onCancel, editingItem }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [errors, setErrors] = useState({});

  // if we're in edit mode, pre-fill the form
  useEffect(() => {
    if (editingItem) {
      setName(editingItem.name);
      setPrice(String(editingItem.price));
    } else {
      setName("");
      setPrice("");
    }
    setErrors({});
  }, [editingItem]);

  function validate() {
    const newErrors = {};
    if (!name.trim()) newErrors.name = "Please enter an item name";
    if (!price || isNaN(price) || Number(price) <= 0)
      newErrors.price = "Enter a valid price greater than 0";
    return newErrors;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    onSubmit({ name: name.trim(), price: parseFloat(price) });
  }

  return (
    <div className={styles.overlay}>
      <div className={styles.formCard}>
        <h2 className={styles.title}>
          {editingItem ? "Edit Item" : "Add New Item"}
        </h2>

        <form onSubmit={handleSubmit} noValidate>
          <div className={styles.field}>
            <label htmlFor="itemName" className={styles.label}>
              Item Name
            </label>
            <input
              id="itemName"
              type="text"
              className={`${styles.input} ${errors.name ? styles.inputError : ""}`}
              placeholder="e.g. Bluetooth Speaker"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors((prev) => ({ ...prev, name: "" }));
              }}
            />
            {errors.name && (
              <span className={styles.errorText}>{errors.name}</span>
            )}
          </div>

          <div className={styles.field}>
            <label htmlFor="itemPrice" className={styles.label}>
              Price (₹)
            </label>
            <input
              id="itemPrice"
              type="number"
              min="0"
              step="0.01"
              className={`${styles.input} ${errors.price ? styles.inputError : ""}`}
              placeholder="e.g. 999"
              value={price}
              onChange={(e) => {
                setPrice(e.target.value);
                if (errors.price) setErrors((prev) => ({ ...prev, price: "" }));
              }}
            />
            {errors.price && (
              <span className={styles.errorText}>{errors.price}</span>
            )}
          </div>

          <div className={styles.actions}>
            <button
              type="button"
              className={styles.cancelBtn}
              onClick={onCancel}
            >
              Cancel
            </button>
            <button type="submit" className={styles.submitBtn}>
              {editingItem ? "Save Changes" : "Add to Cart"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddItemForm;

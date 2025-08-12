"use client";


import React, { useState, useEffect } from 'react';
import { InputText } from 'primereact/inputtext';
import { InputNumber, InputNumberValueChangeEvent } from 'primereact/inputnumber';
import { Button } from 'primereact/button';
import { InputTextarea } from 'primereact/inputtextarea';
import { Product } from '../types/product'; // Assuming you will create this type

interface ProductFormProps {
  product: Product | null;
  onSave: (productData: Omit<Product, 'id'>) => void;
  onCancel: () => void;
}

const ProductForm: React.FC<ProductFormProps> = ({ product, onSave, onCancel }) => {
  const [productData, setProductData] = useState<Omit<Product, 'id'>>({
    name: '',
    description: '',
    price: 0.0,
    stockQuantity: 0,
  });

  useEffect(() => {
    if (product) {
      setProductData({
        name: product.name,
        description: product.description,
        price: product.price,
        stockQuantity: product.stockQuantity,
      });
    } else {
      setProductData({
        name: '',
        description: '',
        price: 0.0,
        stockQuantity: 0,
      });
    }
  }, [product]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setProductData(prevData => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handlePriceChange = (e: InputNumberValueChangeEvent) => {
    setProductData(prevData => ({
      ...prevData,
      price: e.value ?? 0.0,
    }));
  };

  const handleStockChange = (e: InputNumberValueChangeEvent) => {
    setProductData(prevData => ({
      ...prevData,
      stockQuantity: e.value ?? 0,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSave(productData);
  };

  return (
    <form onSubmit={handleSubmit} className="p-fluid">
      <div className="field mb-4">
        <label htmlFor="name" className="font-bold">Name</label>
        <InputText
          id="name"
          name="name"
          value={productData.name}
          onChange={handleChange}
          required
        />
      </div>
      <div className="field mb-4">
        <label htmlFor="description" className="font-bold">Description</label>
        <InputTextarea
          id="description"
          name="description"
          value={productData.description}
          onChange={handleChange}
          rows={3}
        />
      </div>
      <div className="field mb-4">
        <label htmlFor="price" className="font-bold">Price</label>
        <InputNumber
          id="price"
          name="price"
          value={productData.price}
          onValueChange={handlePriceChange}
          mode="currency"
          currency="USD"
          locale="en-US"
          required
        />
      </div>
      <div className="field mb-4">
        <label htmlFor="stockQuantity" className="font-bold">Stock Quantity</label>
        <InputNumber
          id="stockQuantity"
          name="stockQuantity"
          value={productData.stockQuantity}
          onValueChange={handleStockChange}
          required
        />
      </div>
      <div className="flex justify-end gap-2 mt-4">
        <Button
          label="Cancel"
          icon="pi pi-times"
          className="p-button-text"
          onClick={onCancel}
        />
        <Button
          label="Save"
          icon="pi pi-check"
          type="submit"
        />
      </div>
    </form>
  );
};

export default ProductForm;
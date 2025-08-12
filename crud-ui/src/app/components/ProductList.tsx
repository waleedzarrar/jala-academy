"use client";


import React, { useState, useEffect } from "react";
import axios from "axios";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";
import { Dialog } from "primereact/dialog";
import ProductForm from "./ProductForm";
import { Product } from '../types/product';

const ProductList = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [globalFilter, setGlobalFilter] = useState<string>("");
  const [visible, setVisible] = useState<boolean>(false);
  const [isNew, setIsNew] = useState<boolean>(true);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const API_URL = "http://localhost:8081/api/products";

  const fetchProducts = (search: string = "") => {
    const params = new URLSearchParams();
    if (search) {
      params.append("search", search);
    }
    axios.get<{ content: Product[] }>(`${API_URL}`, { params })
      .then(response => {
        setProducts(response.data.content);
      })
      .catch(error => console.error("Error fetching data:", error));
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = (id: number) => {
    axios.delete(`${API_URL}/${id}`)
      .then(() => fetchProducts())
      .catch(error => console.error("Error deleting product:", error));
  };

  const handleEdit = (product: Product) => {
    setSelectedProduct(product);
    setIsNew(false);
    setVisible(true);
  };

  const handleNew = () => {
    setSelectedProduct(null);
    setIsNew(true);
    setVisible(true);
  };

  const handleSave = (productData: Omit<Product, 'id'>) => {
    if (isNew) {
      axios.post(API_URL, productData)
        .then(() => {
          fetchProducts();
          setVisible(false);
        })
        .catch(error => console.error("Error creating product:", error));
    } else {
      axios.put(`${API_URL}/${selectedProduct?.id}`, productData)
        .then(() => {
          fetchProducts();
          setVisible(false);
        })
        .catch(error => console.error("Error updating product:", error));
    }
  };

  const actionBodyTemplate = (rowData: Product) => {
    return (
      <div className="flex gap-2">
        <Button
          icon="pi pi-pencil"
          className="p-button-rounded p-button-success"
          onClick={() => handleEdit(rowData)}
        />
        <Button
          icon="pi pi-trash"
          className="p-button-rounded p-button-danger"
          onClick={() => handleDelete(rowData.id)}
        />
      </div>
    );
  };

  const header = (
    <div className="flex justify-between items-center p-4 bg-white rounded-lg shadow-sm">
      <Button
        label="New"
        icon="pi pi-plus"
        className="p-button-success"
        onClick={handleNew}
      />
      <span className="p-input-icon-left">
        <i className="pi pi-search" />
        <InputText
          value={globalFilter}
          onChange={(e) => {
            setGlobalFilter(e.target.value);
            fetchProducts(e.target.value);
          }}
          placeholder="Search..."
        />
      </span>
    </div>
  );

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold mb-8 text-center text-gray-800">Product Management</h1>
      <DataTable
        value={products}
        paginator
        rows={10}
        rowsPerPageOptions={[5, 10, 25, 50]}
        header={header}
        globalFilter={globalFilter}
        emptyMessage="No products found."
        className="shadow-lg rounded-lg"
      >
        <Column field="id" header="ID" sortable />
        <Column field="name" header="Name" sortable />
        <Column field="description" header="Description" />
        <Column field="price" header="Price" sortable />
        <Column field="stockQuantity" header="Stock" sortable />
        <Column
          header="Actions"
          body={actionBodyTemplate}
          style={{ width: '12rem' }}
        />
      </DataTable>

      <Dialog
        header={isNew ? "New Product" : "Edit Product"}
        visible={visible}
        onHide={() => setVisible(false)}
        style={{ width: '50vw' }}
      >
        <ProductForm
          product={selectedProduct}
          onSave={handleSave}
          onCancel={() => setVisible(false)}
        />
      </Dialog>
    </div>
  );
};

export default ProductList;
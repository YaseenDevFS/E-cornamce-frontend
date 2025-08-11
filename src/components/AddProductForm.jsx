import React, { useState, useEffect } from 'react';
import axios from 'axios';
import AdminConfirm from './AdminConfirm'; // استدعاء صفحة التأكيد
import './AddProductForm.css';

const AddProductForm = () => {
  const [isAdminConfirmed, setIsAdminConfirmed] = useState(false);



  const [formData, setFormData] = useState({
    name: '',
    price: '',
    description: '',
    category: '',
    yearEnd: ''
  });

  const [file, setFile] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append('name', formData.name);
    data.append('price', formData.price);
    data.append('description', formData.description);
    data.append('category', formData.category);
    data.append('yearEnd', formData.yearEnd);

    if (file) {
      data.append('file', file);
    }

    try {
      const token = localStorage.getItem('token');

      const config = {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${token}`,
        },
      };

      const res = await axios.post('https://e-cornamce-w.up.railway.app//api/admin/product/all', data, config);

      console.log('Product added:', res.data);
      alert('تم رفع المنتج بنجاح!');
    } catch (err) {
      console.error('Error:', err);
      alert('حصلت مشكلة أثناء رفع المنتج.');
    }
  };

  if (!isAdminConfirmed) {
    return <AdminConfirm onConfirm={() => setIsAdminConfirmed(true)} />;
  }

  return (
    <form className="add-product-form" onSubmit={handleSubmit}>
      <input type="text" name="name" placeholder="اسم المنتج" onChange={handleChange} />
      <input type="number" name="price" placeholder="السعر" onChange={handleChange} />
      <textarea name="description" placeholder="الوصف" onChange={handleChange}></textarea>
      <input type="text" name="category" placeholder="التصنيف" onChange={handleChange} />
      <input type="text" name="yearEnd" placeholder="نهاية السنة" onChange={handleChange} />
      <input type="file" name="file" onChange={handleFileChange} />
      <button type="submit">رفع المنتج</button>
    </form>
  );
};

export default AddProductForm;
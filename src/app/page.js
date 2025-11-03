"use client";

import { useState, useEffect } from 'react';
import axios from 'axios';
import Image from 'next/image';

const API_URL = 'https://pc03-web.onrender.com/api/products';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState({ name: '', description: '', price: '' });
  const [isEditing, setIsEditing] = useState(false);
  const [currentProductId, setCurrentProductId] = useState(null);
  const [feedbackMessage, setFeedbackMessage] = useState({ type: '', text: '' });
  const [isPanelOpen, setIsPanelOpen] = useState(false);

  useEffect(() => {
    fetchProducts();
  }, []);

  const showFeedback = (type, text) => {
    setFeedbackMessage({ type, text });
    setTimeout(() => {
      setFeedbackMessage({ type: '', text: '' });
    }, 3000);
  };

  const fetchProducts = async () => {
    try {
      const response = await axios.get(API_URL);
      setProducts(response.data);
    } catch (error) {
      console.error('Error al obtener productos:', error);
      showFeedback('error', 'Error al cargar los productos.');
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.price || isNaN(parseFloat(formData.price)) || parseFloat(formData.price) <= 0) {
      showFeedback('error', 'Por favor, rellena el nombre y un precio válido y positivo.');
      return;
    }

    const productData = {
      name: formData.name,
      description: formData.description,
      price: parseFloat(formData.price),
    };

    try {
      if (isEditing) {
        await axios.put(`${API_URL}/${currentProductId}`, productData);
        showFeedback('success', 'Producto actualizado con éxito!');
      } else {
        await axios.post(API_URL, productData);
        showFeedback('success', 'Producto creado con éxito!');
      }
      fetchProducts();
      resetForm();
      setIsPanelOpen(false); // Cierra el panel después de guardar
    } catch (error) {
      console.error('Error al guardar producto:', error);
      showFeedback('error', `Error al ${isEditing ? 'actualizar' : 'crear'} el producto.`);
    }
  };

  const handleEdit = (product) => {
    setIsEditing(true);
    setCurrentProductId(product.id);
    setFormData({
      name: product.name,
      description: product.description,
      price: product.price,
    });
    setIsPanelOpen(true); // Abre el panel para editar
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este producto? Esta acción no se puede deshacer.')) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        showFeedback('success', 'Producto eliminado con éxito!');
        fetchProducts();
      } catch (error) {
        console.error('Error al eliminar producto:', error);
        showFeedback('error', 'Error al eliminar el producto.');
      }
    }
  };

  const resetForm = () => {
    setIsEditing(false);
    setCurrentProductId(null);
    setFormData({ name: '', description: '', price: '' });
  };

  const openPanel = () => {
    resetForm();
    setIsPanelOpen(true);
  };

  const closePanel = () => {
    setIsPanelOpen(false);
    resetForm();
  };

  return (
    <main className="container">
      
      {/* Mensaje de Feedback */}
      {feedbackMessage.text && (
        <div className={`feedback-message feedback-${feedbackMessage.type}`}>
          {feedbackMessage.text}
        </div>
      )}

      {/* --- Encabezado de la sección principal --- */}
      <div className="product-section-header">
        <h2>Gestión de Pasteles</h2>
        <button className="form-floating-btn" onClick={openPanel}>
          <span className="form-add-icon">+</span> Añadir Producto
        </button>
      </div>

      {/* --- Grilla de Productos --- */}
      <section>
        {products.length === 0 ? (
          <p style={{ textAlign: 'center', color: 'var(--text-light)', fontSize: '1.1rem' }}>
            Aún no hay productos. ¡Añade tu primer pastel!
          </p>
        ) : (
          <div className="products-grid">
            {products.map((product) => (
              <div key={product.id} className="product-card">
                
                {/* Imagen del producto */}
                <Image 
                  src={product.image_url || 'https://via.placeholder.com/400?text=La+Dulce+Miga'} 
                  alt={product.name} 
                  width={400} 
                  height={250} 
                  priority 
                />
                
                <div className="product-card-content">
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>
                  
                  <div className="product-card-bottom">
                    <div className="price">S/ {parseFloat(product.price).toFixed(2)}</div>
                    
                    {/* INICIO DEL BLOQUE CORREGIDO DE BOTONES */}
                    <div className="product-card-actions">
                      <button 
                        className="action-btn btn-edit-action" 
                        onClick={() => handleEdit(product)} 
                        title="Editar Producto"
                      >
                        {/* Ícono de Lápiz/Editar (Unicode) */}
                        &#9998; 
                      </button>
                      <button 
                        className="action-btn btn-delete-action" 
                        onClick={() => handleDelete(product.id)} 
                        title="Eliminar Producto"
                      >
                        {/* Ícono de Papelera (Unicode) */}
                        &#128465; 
                      </button>
                    </div>
                    {/* FIN DEL BLOQUE CORREGIDO DE BOTONES */}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* --- Panel del Formulario --- */}
      <div className={`form-panel ${isPanelOpen ? 'open' : ''}`}>
        <div className="form-panel-header">
          <h2>{isEditing ? '🍰 Editar Pastel' : '🧁 Nuevo Pastel'}</h2>
          <button className="form-close-btn" onClick={closePanel}>×</button>
        </div>
        <div className="form-panel-body">
          <form onSubmit={handleSubmit}>
            
            <div className="form-group">
              <label htmlFor="name">Nombre</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="description">Descripción</label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
              ></textarea>
            </div>

            <div className="form-group">
              <label htmlFor="price">Precio (S/)</label>
              <input
                type="number"
                id="price"
                name="price"
                step="0.01"
                min="0"
                value={formData.price}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="button-group">
              <button type="button" className="btn btn-secondary" onClick={closePanel}>
                Cancelar
              </button>
              <button type="submit" className="btn btn-primary">
                {isEditing ? 'Guardar Cambios' : 'Añadir Pastel'}
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Overlay para oscurecer el fondo */}
      <div className={`overlay ${isPanelOpen ? 'open' : ''}`} onClick={closePanel}></div>

    </main>
  );
}
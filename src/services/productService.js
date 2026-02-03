import api from './api';

/**
 * Ürün API Servisi
 */
const productService = {
  /**
   * Tüm aktif ürünleri getir
   * @returns {Promise<Array>} Ürün listesi
   */
  getAll: async () => {
    try {
      const response = await api.get('/products');
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Belirli bir ürünü getir
   * @param {number} id - Ürün ID
   * @returns {Promise<Object>} Ürün detayı
   */
  getById: async (id) => {
    try {
      const response = await api.get(`/products/${id}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Yeni ürün oluştur
   * @param {Object} data - CreateProductRequest
   * @returns {Promise<Object>} Oluşturulan ürün
   */
  create: async (data) => {
    try {
      const response = await api.post('/products', data);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Ürün güncelle
   * @param {Object} data - UpdateProductRequest
   * @returns {Promise<Object>} Güncellenen ürün
   */
  update: async (data) => {
    try {
      const response = await api.put('/products', data);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Ürün sil (soft delete)
   * @param {number} id - Ürün ID
   * @returns {Promise<void>}
   */
  delete: async (id) => {
    try {
      await api.delete(`/products/${id}`);
    } catch (error) {
      throw error;
    }
  }
};

export default productService;

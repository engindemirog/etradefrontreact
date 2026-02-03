import api from './api';

/**
 * Kategori API Servisi
 */
const categoryService = {
  /**
   * Tüm aktif kategorileri getir
   * @returns {Promise<Array>} Kategori listesi
   */
  getAll: async () => {
    try {
      const response = await api.get('/categories');
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Belirli bir kategoriyi getir
   * @param {number} id - Kategori ID
   * @returns {Promise<Object>} Kategori detayı
   */
  getById: async (id) => {
    try {
      const response = await api.get(`/categories/${id}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Yeni kategori oluştur
   * @param {Object} data - { name, description }
   * @returns {Promise<Object>} Oluşturulan kategori
   */
  create: async (data) => {
    try {
      const response = await api.post('/categories', data);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Kategori güncelle
   * @param {Object} data - { id, name, description }
   * @returns {Promise<Object>} Güncellenen kategori
   */
  update: async (data) => {
    try {
      const response = await api.put('/categories', data);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Kategori sil (soft delete)
   * @param {number} id - Kategori ID
   * @returns {Promise<void>}
   */
  delete: async (id) => {
    try {
      await api.delete(`/categories/${id}`);
    } catch (error) {
      throw error;
    }
  }
};

export default categoryService;

import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Form, Button, Card, Alert, Spinner, InputGroup } from 'react-bootstrap';
import { FiSave, FiX, FiImage, FiPackage, FiDollarSign, FiHash, FiFileText, FiLayers } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import productService from '../services/productService';
import categoryService from '../services/categoryService';
import './AddProductPage.css';

const AddProductPage = () => {
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    stockQuantity: '',
    imageUrl: '',
    sku: '',
    categoryId: ''
  });

  // Kategoriler
  const [categories, setCategories] = useState([]);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [categoriesError, setCategoriesError] = useState(null);

  // Form durumu
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);
  const [validationErrors, setValidationErrors] = useState({});

  // Kategorileri yükle
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setCategoriesLoading(true);
        const data = await categoryService.getAll();
        setCategories(data);
        setCategoriesError(null);
      } catch (err) {
        setCategoriesError('Kategoriler yüklenirken bir hata oluştu.');
        console.error('Kategori yükleme hatası:', err);
      } finally {
        setCategoriesLoading(false);
      }
    };

    fetchCategories();
  }, []);

  // Input değişikliklerini yönet
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Validation error'ı temizle
    if (validationErrors[name]) {
      setValidationErrors(prev => ({
        ...prev,
        [name]: null
      }));
    }
  };

  // Client-side validasyon
  const validateForm = () => {
    const errors = {};

    if (!formData.name.trim()) {
      errors.name = 'Ürün adı boş olamaz';
    } else if (formData.name.length < 2) {
      errors.name = 'Ürün adı en az 2 karakter olmalıdır';
    } else if (formData.name.length > 255) {
      errors.name = 'Ürün adı en fazla 255 karakter olabilir';
    }

    if (formData.description && formData.description.length > 1000) {
      errors.description = 'Ürün açıklaması en fazla 1000 karakter olabilir';
    }

    if (!formData.price) {
      errors.price = 'Fiyat boş olamaz';
    } else if (isNaN(parseFloat(formData.price)) || parseFloat(formData.price) <= 0) {
      errors.price = 'Fiyat pozitif bir sayı olmalıdır';
    }

    if (!formData.stockQuantity) {
      errors.stockQuantity = 'Stok miktarı boş olamaz';
    } else if (isNaN(parseInt(formData.stockQuantity)) || parseInt(formData.stockQuantity) < 0) {
      errors.stockQuantity = 'Stok miktarı negatif olamaz';
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Form gönderimi
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Client-side validasyon
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      // API'ye gönderilecek veriyi hazırla
      const productData = {
        name: formData.name.trim(),
        description: formData.description.trim() || null,
        price: parseFloat(formData.price),
        stockQuantity: parseInt(formData.stockQuantity),
        imageUrl: formData.imageUrl.trim() || null,
        sku: formData.sku.trim() || null,
        categoryId: formData.categoryId ? parseInt(formData.categoryId) : null
      };

      await productService.create(productData);
      
      setSuccess(true);
      setFormData({
        name: '',
        description: '',
        price: '',
        stockQuantity: '',
        imageUrl: '',
        sku: '',
        categoryId: ''
      });

      // 2 saniye sonra başarı mesajını kaldır
      setTimeout(() => {
        setSuccess(false);
      }, 3000);

    } catch (err) {
      console.error('Ürün ekleme hatası:', err);
      
      if (err.validationErrors) {
        setValidationErrors(err.validationErrors);
      } else {
        setError(err.message || 'Ürün eklenirken bir hata oluştu.');
      }
    } finally {
      setLoading(false);
    }
  };

  // Formu temizle
  const handleReset = () => {
    setFormData({
      name: '',
      description: '',
      price: '',
      stockQuantity: '',
      imageUrl: '',
      sku: '',
      categoryId: ''
    });
    setValidationErrors({});
    setError(null);
    setSuccess(false);
  };

  // Fiyat formatı
  const formatPrice = (value) => {
    if (!value) return '';
    const number = parseFloat(value);
    if (isNaN(number)) return value;
    return new Intl.NumberFormat('tr-TR', {
      style: 'currency',
      currency: 'TRY'
    }).format(number);
  };

  return (
    <div className="add-product-page">
      {/* Page Header */}
      <div className="page-header-section">
        <Container>
          <Row className="align-items-center">
            <Col>
              <nav aria-label="breadcrumb">
                <ol className="breadcrumb mb-2">
                  <li className="breadcrumb-item"><Link to="/">Ana Sayfa</Link></li>
                  <li className="breadcrumb-item"><Link to="/admin">Admin Panel</Link></li>
                  <li className="breadcrumb-item active">Ürün Ekle</li>
                </ol>
              </nav>
              <h1 className="page-title">
                <FiPackage className="me-3" />
                Yeni Ürün Ekle
              </h1>
              <p className="page-subtitle">Mağazanıza yeni bir ürün ekleyin</p>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Form Section */}
      <section className="form-section py-5">
        <Container>
          <Row className="justify-content-center">
            <Col lg={10} xl={8}>
              {/* Success Alert */}
              {success && (
                <Alert variant="success" className="premium-alert mb-4">
                  <Alert.Heading>
                    <FiPackage className="me-2" />
                    Başarılı!
                  </Alert.Heading>
                  <p className="mb-0">Ürün başarıyla eklendi. Yeni bir ürün ekleyebilir veya ürün listesine dönebilirsiniz.</p>
                </Alert>
              )}

              {/* Error Alert */}
              {error && (
                <Alert variant="danger" className="premium-alert mb-4" onClose={() => setError(null)} dismissible>
                  <Alert.Heading>Hata!</Alert.Heading>
                  <p className="mb-0">{error}</p>
                </Alert>
              )}

              {/* Categories Loading Error */}
              {categoriesError && (
                <Alert variant="warning" className="premium-alert mb-4">
                  <p className="mb-0">{categoriesError}</p>
                </Alert>
              )}

              <Card className="premium-card">
                <Card.Header className="premium-card-header">
                  <h5 className="mb-0">Ürün Bilgileri</h5>
                </Card.Header>
                <Card.Body className="p-4">
                  <Form onSubmit={handleSubmit}>
                    <Row>
                      {/* Ürün Adı */}
                      <Col md={6}>
                        <Form.Group className="mb-4">
                          <Form.Label className="premium-label">
                            <FiPackage className="me-2" />
                            Ürün Adı <span className="text-danger">*</span>
                          </Form.Label>
                          <Form.Control
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Ürün adını giriniz"
                            className={`premium-input ${validationErrors.name ? 'is-invalid' : ''}`}
                            maxLength={255}
                          />
                          {validationErrors.name && (
                            <Form.Control.Feedback type="invalid">
                              {validationErrors.name}
                            </Form.Control.Feedback>
                          )}
                          <Form.Text className="text-muted">
                            {formData.name.length}/255 karakter
                          </Form.Text>
                        </Form.Group>
                      </Col>

                      {/* SKU */}
                      <Col md={6}>
                        <Form.Group className="mb-4">
                          <Form.Label className="premium-label">
                            <FiHash className="me-2" />
                            Stok Kodu (SKU)
                          </Form.Label>
                          <Form.Control
                            type="text"
                            name="sku"
                            value={formData.sku}
                            onChange={handleChange}
                            placeholder="Örn: PROD-001"
                            className={`premium-input ${validationErrors.sku ? 'is-invalid' : ''}`}
                          />
                          {validationErrors.sku && (
                            <Form.Control.Feedback type="invalid">
                              {validationErrors.sku}
                            </Form.Control.Feedback>
                          )}
                          <Form.Text className="text-muted">
                            Benzersiz stok kodu (opsiyonel)
                          </Form.Text>
                        </Form.Group>
                      </Col>

                      {/* Fiyat */}
                      <Col md={6}>
                        <Form.Group className="mb-4">
                          <Form.Label className="premium-label">
                            <FiDollarSign className="me-2" />
                            Fiyat (₺) <span className="text-danger">*</span>
                          </Form.Label>
                          <InputGroup>
                            <Form.Control
                              type="number"
                              name="price"
                              value={formData.price}
                              onChange={handleChange}
                              placeholder="0.00"
                              step="0.01"
                              min="0.01"
                              className={`premium-input ${validationErrors.price ? 'is-invalid' : ''}`}
                            />
                            <InputGroup.Text>₺</InputGroup.Text>
                            {validationErrors.price && (
                              <Form.Control.Feedback type="invalid">
                                {validationErrors.price}
                              </Form.Control.Feedback>
                            )}
                          </InputGroup>
                          {formData.price && !validationErrors.price && (
                            <Form.Text className="text-success">
                              {formatPrice(formData.price)}
                            </Form.Text>
                          )}
                        </Form.Group>
                      </Col>

                      {/* Stok Miktarı */}
                      <Col md={6}>
                        <Form.Group className="mb-4">
                          <Form.Label className="premium-label">
                            <FiLayers className="me-2" />
                            Stok Miktarı <span className="text-danger">*</span>
                          </Form.Label>
                          <Form.Control
                            type="number"
                            name="stockQuantity"
                            value={formData.stockQuantity}
                            onChange={handleChange}
                            placeholder="0"
                            min="0"
                            className={`premium-input ${validationErrors.stockQuantity ? 'is-invalid' : ''}`}
                          />
                          {validationErrors.stockQuantity && (
                            <Form.Control.Feedback type="invalid">
                              {validationErrors.stockQuantity}
                            </Form.Control.Feedback>
                          )}
                        </Form.Group>
                      </Col>

                      {/* Kategori */}
                      <Col md={6}>
                        <Form.Group className="mb-4">
                          <Form.Label className="premium-label">
                            <FiLayers className="me-2" />
                            Kategori
                          </Form.Label>
                          <Form.Select
                            name="categoryId"
                            value={formData.categoryId}
                            onChange={handleChange}
                            className={`premium-input ${validationErrors.categoryId ? 'is-invalid' : ''}`}
                            disabled={categoriesLoading}
                          >
                            <option value="">
                              {categoriesLoading ? 'Yükleniyor...' : 'Kategori seçiniz'}
                            </option>
                            {categories.map(category => (
                              <option key={category.id} value={category.id}>
                                {category.name}
                              </option>
                            ))}
                          </Form.Select>
                          {validationErrors.categoryId && (
                            <Form.Control.Feedback type="invalid">
                              {validationErrors.categoryId}
                            </Form.Control.Feedback>
                          )}
                          <Form.Text className="text-muted">
                            {categories.length} kategori mevcut
                          </Form.Text>
                        </Form.Group>
                      </Col>

                      {/* Ürün Resmi URL */}
                      <Col md={6}>
                        <Form.Group className="mb-4">
                          <Form.Label className="premium-label">
                            <FiImage className="me-2" />
                            Ürün Resmi URL
                          </Form.Label>
                          <Form.Control
                            type="url"
                            name="imageUrl"
                            value={formData.imageUrl}
                            onChange={handleChange}
                            placeholder="https://example.com/image.jpg"
                            className={`premium-input ${validationErrors.imageUrl ? 'is-invalid' : ''}`}
                          />
                          {validationErrors.imageUrl && (
                            <Form.Control.Feedback type="invalid">
                              {validationErrors.imageUrl}
                            </Form.Control.Feedback>
                          )}
                        </Form.Group>
                      </Col>

                      {/* Açıklama */}
                      <Col md={12}>
                        <Form.Group className="mb-4">
                          <Form.Label className="premium-label">
                            <FiFileText className="me-2" />
                            Ürün Açıklaması
                          </Form.Label>
                          <Form.Control
                            as="textarea"
                            rows={4}
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Ürün hakkında detaylı açıklama yazınız..."
                            className={`premium-input ${validationErrors.description ? 'is-invalid' : ''}`}
                            maxLength={1000}
                          />
                          {validationErrors.description && (
                            <Form.Control.Feedback type="invalid">
                              {validationErrors.description}
                            </Form.Control.Feedback>
                          )}
                          <Form.Text className="text-muted">
                            {formData.description.length}/1000 karakter
                          </Form.Text>
                        </Form.Group>
                      </Col>

                      {/* Resim Önizleme */}
                      {formData.imageUrl && (
                        <Col md={12} className="mb-4">
                          <div className="image-preview-section">
                            <Form.Label className="premium-label">Resim Önizleme</Form.Label>
                            <div className="image-preview">
                              <img 
                                src={formData.imageUrl} 
                                alt="Ürün önizleme" 
                                onError={(e) => {
                                  e.target.style.display = 'none';
                                }}
                              />
                            </div>
                          </div>
                        </Col>
                      )}
                    </Row>

                    {/* Form Actions */}
                    <div className="form-actions">
                      <Button
                        type="button"
                        variant="outline-secondary"
                        className="btn-reset me-3"
                        onClick={handleReset}
                        disabled={loading}
                      >
                        <FiX className="me-2" />
                        Temizle
                      </Button>
                      <Button
                        type="submit"
                        className="btn-gold btn-submit"
                        disabled={loading}
                      >
                        {loading ? (
                          <>
                            <Spinner animation="border" size="sm" className="me-2" />
                            Kaydediliyor...
                          </>
                        ) : (
                          <>
                            <FiSave className="me-2" />
                            Ürünü Kaydet
                          </>
                        )}
                      </Button>
                    </div>
                  </Form>
                </Card.Body>
              </Card>

              {/* Bilgilendirme Kartı */}
              <Card className="info-card mt-4">
                <Card.Body>
                  <h6 className="info-title">
                    <FiFileText className="me-2" />
                    Bilgilendirme
                  </h6>
                  <ul className="info-list">
                    <li><span className="text-danger">*</span> ile işaretli alanlar zorunludur.</li>
                    <li>Fiyat pozitif bir sayı olmalıdır.</li>
                    <li>SKU (Stok Kodu) benzersiz olmalıdır.</li>
                    <li>Ürün açıklaması en fazla 1000 karakter olabilir.</li>
                    <li>Resim URL'si geçerli bir URL formatında olmalıdır.</li>
                  </ul>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>
    </div>
  );
};

export default AddProductPage;

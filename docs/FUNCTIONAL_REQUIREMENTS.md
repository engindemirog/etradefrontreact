# E-Trade Backend - Functional Requirements Document

> **Versiyon:** 1.0  
> **Tarih:** 3 Şubat 2026  
> **Amaç:** Bu doküman, e-ticaret uygulamasının backend API'sinin fonksiyonel gereksinimlerini tanımlar. Frontend geliştirme sürecinde referans olarak kullanılacaktır.

---

## 📋 İçindekiler

1. [Genel Bakış](#genel-bakış)
2. [API Konfigürasyonu](#api-konfigürasyonu)
3. [Veri Modelleri](#veri-modelleri)
4. [Kategori Yönetimi](#kategori-yönetimi)
5. [Ürün Yönetimi](#ürün-yönetimi)
6. [Hata Yönetimi](#hata-yönetimi)
7. [Çoklu Dil Desteği](#çoklu-dil-desteği)
8. [Frontend Entegrasyon Notları](#frontend-entegrasyon-notları)

---

## Genel Bakış

E-Trade Backend, RESTful API prensiplerine uygun bir e-ticaret backend servisidir.

### Temel Özellikler
- ✅ Kategori CRUD işlemleri
- ✅ Ürün CRUD işlemleri
- ✅ Ürün-Kategori ilişkisi
- ✅ Soft Delete (kayıtlar fiziksel olarak silinmez)
- ✅ Validasyon ve iş kuralları
- ✅ Çoklu dil desteği (Türkçe/İngilizce)
- ✅ Swagger/OpenAPI dokümantasyonu

---

## API Konfigürasyonu

| Özellik | Değer |
|---------|-------|
| **Base URL** | `http://localhost:8081/api` |
| **Swagger UI** | `http://localhost:8081/swagger-ui.html` |
| **OpenAPI Docs** | `http://localhost:8081/api-docs` |
| **H2 Console** | `http://localhost:8081/h2-console` |

### HTTP Headers

| Header | Açıklama | Örnek |
|--------|----------|-------|
| `Content-Type` | Request body formatı | `application/json` |
| `Accept` | Response formatı | `application/json` |
| `Accept-Language` | Dil tercihi | `tr-TR`, `en-US` |

---

## Veri Modelleri

### Category (Kategori)

#### CategoryResponse
```json
{
  "id": 1,
  "name": "Elektronik",
  "description": "Elektronik ürünler kategorisi",
  "createdDate": "2026-02-03T10:30:00",
  "updatedDate": "2026-02-03T10:30:00",
  "isActive": true
}
```

#### CategoryListResponse
```json
{
  "id": 1,
  "name": "Elektronik",
  "description": "Elektronik ürünler kategorisi"
}
```

#### CreateCategoryRequest
```json
{
  "name": "Elektronik",          // Zorunlu, boş olamaz
  "description": "Açıklama"      // Opsiyonel
}
```

#### UpdateCategoryRequest
```json
{
  "id": 1,                       // Zorunlu
  "name": "Elektronik",          // Zorunlu, boş olamaz
  "description": "Açıklama"      // Opsiyonel
}
```

### Product (Ürün)

#### ProductResponse
```json
{
  "id": 1,
  "name": "iPhone 15",
  "description": "Apple iPhone 15 256GB",
  "price": 45999.99,
  "stockQuantity": 50,
  "imageUrl": "https://example.com/iphone15.jpg",
  "sku": "APPL-IPH15-256",
  "categoryId": 1,
  "categoryName": "Elektronik",
  "createdDate": "2026-02-03T10:30:00",
  "updatedDate": "2026-02-03T10:30:00",
  "isActive": true
}
```

#### ProductListResponse
```json
{
  "id": 1,
  "name": "iPhone 15",
  "description": "Apple iPhone 15 256GB",
  "price": 45999.99,
  "stockQuantity": 50,
  "imageUrl": "https://example.com/iphone15.jpg",
  "categoryId": 1,
  "categoryName": "Elektronik"
}
```

#### CreateProductRequest
```json
{
  "name": "iPhone 15",           // Zorunlu, boş olamaz, min 2, max 255 karakter
  "description": "Açıklama",     // Opsiyonel, max 1000 karakter
  "price": 45999.99,             // Zorunlu, pozitif olmalı
  "stockQuantity": 50,           // Zorunlu, >= 0 olmalı
  "imageUrl": "https://...",     // Opsiyonel
  "sku": "APPL-IPH15-256",       // Opsiyonel, benzersiz olmalı
  "categoryId": 1                // Opsiyonel, geçerli kategori ID
}
```

#### UpdateProductRequest
```json
{
  "id": 1,                       // Zorunlu
  "name": "iPhone 15 Pro",       // Zorunlu, boş olamaz
  "description": "Açıklama",     // Opsiyonel
  "price": 49999.99,             // Zorunlu, pozitif olmalı
  "stockQuantity": 45,           // Zorunlu, >= 0 olmalı
  "imageUrl": "https://...",     // Opsiyonel
  "sku": "APPL-IPH15P-256",      // Opsiyonel, benzersiz olmalı
  "categoryId": 1                // Opsiyonel
}
```

---

## Kategori Yönetimi

### Endpoint: `/api/categories`

#### 1. Tüm Kategorileri Listele

```http
GET /api/categories
```

**Response:** `200 OK`
```json
[
  {
    "id": 1,
    "name": "Elektronik",
    "description": "Elektronik ürünler"
  },
  {
    "id": 2,
    "name": "Giyim",
    "description": "Giyim ürünleri"
  }
]
```

**Frontend Kullanım:**
- Kategori dropdown/select listesi
- Kategori filtreleme
- Sidebar kategori menüsü

---

#### 2. Kategori Detayı Getir

```http
GET /api/categories/{id}
```

**Path Parameters:**
| Parametre | Tip | Açıklama |
|-----------|-----|----------|
| `id` | Long | Kategori ID |

**Response:** `200 OK`
```json
{
  "id": 1,
  "name": "Elektronik",
  "description": "Elektronik ürünler kategorisi",
  "createdDate": "2026-02-03T10:30:00",
  "updatedDate": "2026-02-03T10:30:00",
  "isActive": true
}
```

**Error Response:** `400 Bad Request`
```json
{
  "status": 400,
  "message": "Kategori bulunamadı",
  "timestamp": "2026-02-03T10:30:00"
}
```

---

#### 3. Yeni Kategori Oluştur

```http
POST /api/categories
Content-Type: application/json
```

**Request Body:**
```json
{
  "name": "Elektronik",
  "description": "Elektronik ürünler kategorisi"
}
```

**Validasyon Kuralları:**
| Alan | Kural | Hata Mesajı |
|------|-------|-------------|
| `name` | Zorunlu, boş olamaz | "Kategori adı boş olamaz" |

**Response:** `201 Created`
```json
{
  "id": 1,
  "name": "Elektronik",
  "description": "Elektronik ürünler kategorisi",
  "createdDate": "2026-02-03T10:30:00",
  "updatedDate": "2026-02-03T10:30:00",
  "isActive": true
}
```

**İş Kuralları:**
| Kural | Hata Mesajı |
|-------|-------------|
| Aynı isimde kategori olamaz | "Bu isimde bir kategori zaten mevcut" |

---

#### 4. Kategori Güncelle

```http
PUT /api/categories
Content-Type: application/json
```

**Request Body:**
```json
{
  "id": 1,
  "name": "Elektronik Cihazlar",
  "description": "Güncellenmiş açıklama"
}
```

**Response:** `200 OK`

**İş Kuralları:**
| Kural | Hata Mesajı |
|-------|-------------|
| Kategori mevcut olmalı | "Kategori bulunamadı" |
| Başka kategoride aynı isim olamaz | "Bu isimde bir kategori zaten mevcut" |

---

#### 5. Kategori Sil

```http
DELETE /api/categories/{id}
```

**Response:** `204 No Content`

**İş Kuralları:**
| Kural | Hata Mesajı |
|-------|-------------|
| Kategori mevcut olmalı | "Kategori bulunamadı" |
| Aktif ürünü olan kategori silinemez | "Bu kategoriye ait aktif ürünler bulunmaktadır. Önce ürünleri silmelisiniz." |

> ⚠️ **Not:** Silme işlemi soft delete'tir. Kayıt fiziksel olarak silinmez, `isActive = false` yapılır.

---

## Ürün Yönetimi

### Endpoint: `/api/products`

#### 1. Tüm Ürünleri Listele

```http
GET /api/products
```

**Response:** `200 OK`
```json
[
  {
    "id": 1,
    "name": "iPhone 15",
    "description": "Apple iPhone 15 256GB",
    "price": 45999.99,
    "stockQuantity": 50,
    "imageUrl": "https://example.com/iphone15.jpg",
    "categoryId": 1,
    "categoryName": "Elektronik"
  }
]
```

**Frontend Kullanım:**
- Ürün listesi sayfası
- Ana sayfa ürün grid'i
- Arama sonuçları

---

#### 2. Ürün Detayı Getir

```http
GET /api/products/{id}
```

**Response:** `200 OK`
```json
{
  "id": 1,
  "name": "iPhone 15",
  "description": "Apple iPhone 15 256GB",
  "price": 45999.99,
  "stockQuantity": 50,
  "imageUrl": "https://example.com/iphone15.jpg",
  "sku": "APPL-IPH15-256",
  "categoryId": 1,
  "categoryName": "Elektronik",
  "createdDate": "2026-02-03T10:30:00",
  "updatedDate": "2026-02-03T10:30:00",
  "isActive": true
}
```

**Frontend Kullanım:**
- Ürün detay sayfası
- Quick view modal
- Sepete ekleme öncesi kontrol

---

#### 3. Yeni Ürün Oluştur

```http
POST /api/products
Content-Type: application/json
```

**Request Body:**
```json
{
  "name": "iPhone 15",
  "description": "Apple iPhone 15 256GB",
  "price": 45999.99,
  "stockQuantity": 50,
  "imageUrl": "https://example.com/iphone15.jpg",
  "sku": "APPL-IPH15-256",
  "categoryId": 1
}
```

**Validasyon Kuralları:**
| Alan | Kural | Hata Mesajı |
|------|-------|-------------|
| `name` | Zorunlu, boş olamaz | "Ürün adı boş olamaz" |
| `name` | Min 2 karakter | "Ürün adı en az 2 karakter olmalıdır" |
| `name` | Max 255 karakter | "Ürün adı en fazla 255 karakter olabilir" |
| `price` | Zorunlu | "Fiyat boş olamaz" |
| `price` | Pozitif olmalı | "Fiyat pozitif olmalıdır" |
| `stockQuantity` | Zorunlu | "Stok miktarı boş olamaz" |
| `stockQuantity` | >= 0 olmalı | "Stok miktarı negatif olamaz" |
| `description` | Max 1000 karakter | "Ürün açıklaması en fazla 1000 karakter olabilir" |

**İş Kuralları:**
| Kural | Hata Mesajı |
|-------|-------------|
| SKU benzersiz olmalı | "Bu SKU kodu zaten kullanılmaktadır" |
| Kategori mevcut olmalı (opsiyonel) | "Kategori bulunamadı" |

**Response:** `201 Created`

---

#### 4. Ürün Güncelle

```http
PUT /api/products
Content-Type: application/json
```

**Request Body:**
```json
{
  "id": 1,
  "name": "iPhone 15 Pro",
  "description": "Güncellenmiş açıklama",
  "price": 49999.99,
  "stockQuantity": 45,
  "imageUrl": "https://example.com/iphone15pro.jpg",
  "sku": "APPL-IPH15P-256",
  "categoryId": 1
}
```

**Response:** `200 OK`

**İş Kuralları:**
| Kural | Hata Mesajı |
|-------|-------------|
| Ürün mevcut olmalı | "Ürün bulunamadı" |
| SKU başka üründe kullanılmamalı | "Bu SKU kodu zaten kullanılmaktadır" |

---

#### 5. Ürün Sil

```http
DELETE /api/products/{id}
```

**Response:** `204 No Content`

**İş Kuralları:**
| Kural | Hata Mesajı |
|-------|-------------|
| Ürün mevcut olmalı | "Ürün bulunamadı" |

> ⚠️ **Not:** Silme işlemi soft delete'tir. Kayıt fiziksel olarak silinmez, `isActive = false` yapılır.

---

## Hata Yönetimi

### Error Response Formatı

```json
{
  "status": 400,
  "message": "Hata mesajı",
  "timestamp": "2026-02-03T10:30:00",
  "validationErrors": {
    "name": "Ürün adı boş olamaz",
    "price": "Fiyat pozitif olmalıdır"
  }
}
```

### HTTP Status Kodları

| Kod | Açıklama | Kullanım |
|-----|----------|----------|
| `200 OK` | Başarılı GET/PUT | Okuma ve güncelleme |
| `201 Created` | Başarılı POST | Yeni kayıt oluşturma |
| `204 No Content` | Başarılı DELETE | Silme işlemi |
| `400 Bad Request` | Validasyon/İş kuralı hatası | Kullanıcı hatası |
| `500 Internal Server Error` | Sunucu hatası | Beklenmeyen hatalar |

### Hata Türleri

#### 1. Validasyon Hatası (400)
Form validasyonu başarısız olduğunda döner.

```json
{
  "status": 400,
  "message": "Validasyon hatası",
  "timestamp": "2026-02-03T10:30:00",
  "validationErrors": {
    "name": "Ürün adı boş olamaz",
    "price": "Fiyat pozitif olmalıdır"
  }
}
```

**Frontend İşleme:**
```javascript
// validationErrors objesini form alanlarına göster
Object.keys(error.validationErrors).forEach(field => {
  showFieldError(field, error.validationErrors[field]);
});
```

#### 2. İş Kuralı Hatası (400)
İş kuralı ihlal edildiğinde döner.

```json
{
  "status": 400,
  "message": "Bu SKU kodu zaten kullanılmaktadır",
  "timestamp": "2026-02-03T10:30:00"
}
```

**Frontend İşleme:**
```javascript
// Genel hata mesajı olarak göster (toast/alert)
showErrorToast(error.message);
```

#### 3. Sunucu Hatası (500)
Beklenmeyen hatalar.

```json
{
  "status": 500,
  "message": "Beklenmeyen bir hata oluştu",
  "timestamp": "2026-02-03T10:30:00"
}
```

**Frontend İşleme:**
```javascript
// Genel hata mesajı göster
showErrorToast("Bir hata oluştu. Lütfen tekrar deneyin.");
```

---

## Çoklu Dil Desteği

API, `Accept-Language` header'ına göre mesajları farklı dillerde döndürür.

### Desteklenen Diller

| Kod | Dil |
|-----|-----|
| `tr-TR` | Türkçe (Varsayılan) |
| `en-US` | İngilizce |

### Kullanım

```http
GET /api/products/999
Accept-Language: tr-TR
```

**Response (Türkçe):**
```json
{
  "status": 400,
  "message": "Ürün bulunamadı",
  "timestamp": "2026-02-03T10:30:00"
}
```

```http
GET /api/products/999
Accept-Language: en-US
```

**Response (English):**
```json
{
  "status": 400,
  "message": "Product not found",
  "timestamp": "2026-02-03T10:30:00"
}
```

### Frontend Entegrasyonu

```javascript
// API çağrılarında dil header'ı ekle
const headers = {
  'Content-Type': 'application/json',
  'Accept-Language': getCurrentLocale() // 'tr-TR' veya 'en-US'
};

fetch('/api/products', { headers })
  .then(response => response.json())
  .then(data => console.log(data));
```

---

## Frontend Entegrasyon Notları

### 1. Axios/Fetch Konfigürasyonu

```javascript
// axios instance oluştur
const api = axios.create({
  baseURL: 'http://localhost:8081/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request interceptor - dil header'ı ekle
api.interceptors.request.use(config => {
  config.headers['Accept-Language'] = getCurrentLocale();
  return config;
});

// Response interceptor - hata yönetimi
api.interceptors.response.use(
  response => response,
  error => {
    const errorData = error.response?.data;
    
    if (errorData?.validationErrors) {
      // Form validasyon hatası
      handleValidationErrors(errorData.validationErrors);
    } else if (errorData?.message) {
      // İş kuralı hatası
      showErrorToast(errorData.message);
    } else {
      // Genel hata
      showErrorToast('Bir hata oluştu');
    }
    
    return Promise.reject(error);
  }
);
```

### 2. Form Validasyonu

Frontend'de de validasyon yapılmalı (UX için):

**Ürün Formu:**
| Alan | Validasyon |
|------|------------|
| `name` | required, minLength: 2, maxLength: 255 |
| `description` | maxLength: 1000 |
| `price` | required, min: 0.01 |
| `stockQuantity` | required, min: 0 |
| `imageUrl` | url format |

**Kategori Formu:**
| Alan | Validasyon |
|------|------------|
| `name` | required |

### 3. Soft Delete Davranışı

- Silinen kayıtlar `isActive: false` olarak döner
- Frontend'de silinen kayıtları filtreleyebilirsin
- Admin panelinde silinen kayıtları gösterebilirsin (geri alma için)

```javascript
// Sadece aktif ürünleri filtrele
const activeProducts = products.filter(p => p.isActive);
```

### 4. Kategori-Ürün İlişkisi

- Ürün oluştururken/güncellerken `categoryId` gönder
- API, response'ta `categoryId` ve `categoryName` döner
- Kategori silinmeden önce ürünler silinmeli veya başka kategoriye taşınmalı

### 5. CORS Ayarları

Development ortamında CORS hatası alırsan, backend'de CORS konfigürasyonu yapılmalı.

### 6. Swagger UI Kullanımı

API'yi test etmek için: `http://localhost:8081/swagger-ui.html`

---

## Gelecek Özellikler (Roadmap)

Henüz implement edilmemiş ancak planlanabilecek özellikler:

| Özellik | Açıklama |
|---------|----------|
| 🔐 Authentication | JWT tabanlı kimlik doğrulama |
| 👤 User Management | Kullanıcı kayıt/giriş |
| 🛒 Shopping Cart | Sepet yönetimi |
| 📦 Order Management | Sipariş oluşturma/takip |
| 🔍 Search & Filter | Ürün arama ve filtreleme |
| 📄 Pagination | Sayfalama desteği |
| 🖼️ Image Upload | Resim yükleme |
| 💳 Payment Integration | Ödeme entegrasyonu |

---

## Versiyon Geçmişi

| Versiyon | Tarih | Değişiklikler |
|----------|-------|---------------|
| 1.0 | 03.02.2026 | İlk versiyon - Kategori ve Ürün CRUD |


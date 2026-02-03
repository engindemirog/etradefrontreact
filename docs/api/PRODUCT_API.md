# Product API Documentation

> **Base URL:** `http://localhost:8081/api/products`  
> **Version:** 1.0  
> **Last Updated:** 3 Şubat 2026

---

## 📋 İçindekiler

1. [Genel Bilgi](#genel-bilgi)
2. [Veri Modelleri](#veri-modelleri)
3. [Endpoints](#endpoints)
   - [GET /api/products](#get-apiproducts)
   - [GET /api/products/{id}](#get-apiproductsid)
   - [POST /api/products](#post-apiproducts)
   - [PUT /api/products](#put-apiproducts)
   - [DELETE /api/products/{id}](#delete-apiproductsid)
4. [Hata Kodları](#hata-kodları)
5. [Örnek Kullanım Senaryoları](#örnek-kullanım-senaryoları)

---

## Genel Bilgi

Product API, e-ticaret uygulamasındaki ürünlerin yönetimini sağlar.

### Özellikler
- ✅ CRUD işlemleri (Create, Read, Update, Delete)
- ✅ Soft Delete (kayıtlar fiziksel olarak silinmez)
- ✅ Kategori ilişkisi (Many-to-One)
- ✅ SKU benzersizliği kontrolü
- ✅ Stok ve fiyat validasyonları
- ✅ Çoklu dil desteği (TR/EN)

### HTTP Headers

| Header | Zorunlu | Açıklama | Örnek |
|--------|---------|----------|-------|
| `Content-Type` | Evet (POST/PUT) | Request body formatı | `application/json` |
| `Accept` | Hayır | Response formatı | `application/json` |
| `Accept-Language` | Hayır | Dil tercihi | `tr-TR`, `en-US` |

---

## Veri Modelleri

### Product Entity

| Alan | Tip | Açıklama | Nullable |
|------|-----|----------|----------|
| `id` | Long | Benzersiz kimlik | Hayır |
| `name` | String | Ürün adı | Hayır |
| `description` | String | Ürün açıklaması | Evet |
| `price` | BigDecimal | Ürün fiyatı | Hayır |
| `stockQuantity` | Integer | Stok miktarı | Hayır |
| `imageUrl` | String | Ürün resmi URL | Evet |
| `sku` | String | Stok Kodu (benzersiz) | Evet |
| `category` | Category | İlişkili kategori | Evet |
| `createdDate` | LocalDateTime | Oluşturulma tarihi | Hayır |
| `updatedDate` | LocalDateTime | Son güncelleme tarihi | Hayır |
| `deletedDate` | LocalDateTime | Silinme tarihi | Evet |
| `isActive` | boolean | Aktiflik durumu | Hayır |

---

### Request Models

#### CreateProductRequest

```json
{
  "name": "string",
  "description": "string",
  "price": 0.00,
  "stockQuantity": 0,
  "imageUrl": "string",
  "sku": "string",
  "categoryId": 0
}
```

| Alan | Tip | Zorunlu | Validasyon | Hata Mesajı |
|------|-----|---------|------------|-------------|
| `name` | String | ✅ Evet | @NotBlank, min 2, max 255 | "Ürün adı boş olamaz" |
| `description` | String | ❌ Hayır | max 1000 karakter | "Ürün açıklaması en fazla 1000 karakter olabilir" |
| `price` | BigDecimal | ✅ Evet | @NotNull, @Positive | "Fiyat boş olamaz", "Fiyat pozitif olmalıdır" |
| `stockQuantity` | Integer | ✅ Evet | @NotNull, @PositiveOrZero | "Stok miktarı boş olamaz", "Stok miktarı negatif olamaz" |
| `imageUrl` | String | ❌ Hayır | - | - |
| `sku` | String | ❌ Hayır | Benzersiz olmalı | "Bu SKU kodu zaten kullanılmaktadır" |
| `categoryId` | Long | ❌ Hayır | Geçerli kategori | "Kategori bulunamadı" |

---

#### UpdateProductRequest

```json
{
  "id": 0,
  "name": "string",
  "description": "string",
  "price": 0.00,
  "stockQuantity": 0,
  "imageUrl": "string",
  "sku": "string",
  "categoryId": 0
}
```

| Alan | Tip | Zorunlu | Validasyon | Hata Mesajı |
|------|-----|---------|------------|-------------|
| `id` | Long | ✅ Evet | @NotNull | "ID boş olamaz" |
| `name` | String | ✅ Evet | @NotBlank | "Ürün adı boş olamaz" |
| `description` | String | ❌ Hayır | - | - |
| `price` | BigDecimal | ✅ Evet | @NotNull, @Positive | "Fiyat pozitif olmalıdır" |
| `stockQuantity` | Integer | ✅ Evet | @NotNull, @PositiveOrZero | "Stok miktarı negatif olamaz" |
| `imageUrl` | String | ❌ Hayır | - | - |
| `sku` | String | ❌ Hayır | Benzersiz olmalı | "Bu SKU kodu zaten kullanılmaktadır" |
| `categoryId` | Long | ❌ Hayır | Geçerli kategori | "Kategori bulunamadı" |

---

### Response Models

#### ProductResponse (Detay)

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

| Alan | Tip | Açıklama |
|------|-----|----------|
| `id` | Long | Ürün ID |
| `name` | String | Ürün adı |
| `description` | String | Ürün açıklaması |
| `price` | BigDecimal | Ürün fiyatı |
| `stockQuantity` | Integer | Stok miktarı |
| `imageUrl` | String | Ürün resmi URL |
| `sku` | String | Stok Kodu |
| `categoryId` | Long | Kategori ID |
| `categoryName` | String | Kategori adı |
| `createdDate` | LocalDateTime | Oluşturulma tarihi (ISO 8601) |
| `updatedDate` | LocalDateTime | Son güncelleme tarihi (ISO 8601) |
| `isActive` | boolean | Aktiflik durumu |

---

#### ProductListResponse (Liste)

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

| Alan | Tip | Açıklama |
|------|-----|----------|
| `id` | Long | Ürün ID |
| `name` | String | Ürün adı |
| `description` | String | Ürün açıklaması |
| `price` | BigDecimal | Ürün fiyatı |
| `stockQuantity` | Integer | Stok miktarı |
| `imageUrl` | String | Ürün resmi URL |
| `categoryId` | Long | Kategori ID |
| `categoryName` | String | Kategori adı |

---

## Endpoints

### GET /api/products

Tüm aktif ürünleri listeler.

#### Request

```http
GET /api/products HTTP/1.1
Host: localhost:8081
Accept: application/json
Accept-Language: tr-TR
```

#### Response

**Status:** `200 OK`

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
  },
  {
    "id": 2,
    "name": "Samsung Galaxy S24",
    "description": "Samsung Galaxy S24 Ultra 512GB",
    "price": 54999.99,
    "stockQuantity": 30,
    "imageUrl": "https://example.com/s24.jpg",
    "categoryId": 1,
    "categoryName": "Elektronik"
  },
  {
    "id": 3,
    "name": "MacBook Pro 14",
    "description": "Apple MacBook Pro 14 M3 Pro",
    "price": 89999.99,
    "stockQuantity": 15,
    "imageUrl": "https://example.com/macbook.jpg",
    "categoryId": 1,
    "categoryName": "Elektronik"
  }
]
```

#### cURL Örneği

```bash
curl -X GET "http://localhost:8081/api/products" \
  -H "Accept: application/json" \
  -H "Accept-Language: tr-TR"
```

#### JavaScript Örneği

```javascript
const response = await fetch('http://localhost:8081/api/products', {
  method: 'GET',
  headers: {
    'Accept': 'application/json',
    'Accept-Language': 'tr-TR'
  }
});

const products = await response.json();
console.log(products);
```

#### Frontend Kullanım Alanları
- Ana sayfa ürün listesi
- Ürün grid/list view
- Arama sonuçları
- Kategori filtreleme sonuçları
- Admin panel ürün listesi

---

### GET /api/products/{id}

Belirtilen ID'ye sahip ürünün detaylarını getirir.

#### Request

```http
GET /api/products/1 HTTP/1.1
Host: localhost:8081
Accept: application/json
Accept-Language: tr-TR
```

#### Path Parameters

| Parametre | Tip | Zorunlu | Açıklama |
|-----------|-----|---------|----------|
| `id` | Long | ✅ Evet | Ürün ID |

#### Response - Başarılı

**Status:** `200 OK`

```json
{
  "id": 1,
  "name": "iPhone 15",
  "description": "Apple iPhone 15 256GB - Siyah renk, A17 Pro çip, 48MP kamera sistemi, Dinamik Ada özelliği ile iPhone deneyiminin zirvesi.",
  "price": 45999.99,
  "stockQuantity": 50,
  "imageUrl": "https://example.com/iphone15.jpg",
  "sku": "APPL-IPH15-256-BLK",
  "categoryId": 1,
  "categoryName": "Elektronik",
  "createdDate": "2026-02-03T10:30:00",
  "updatedDate": "2026-02-03T10:30:00",
  "isActive": true
}
```

#### Response - Hata

**Status:** `400 Bad Request`

```json
{
  "status": 400,
  "message": "Ürün bulunamadı",
  "timestamp": "2026-02-03T10:30:00"
}
```

#### cURL Örneği

```bash
curl -X GET "http://localhost:8081/api/products/1" \
  -H "Accept: application/json"
```

#### JavaScript Örneği

```javascript
const productId = 1;
const response = await fetch(`http://localhost:8081/api/products/${productId}`);

if (!response.ok) {
  const error = await response.json();
  throw new Error(error.message);
}

const product = await response.json();
console.log(product);
```

#### Frontend Kullanım Alanları
- Ürün detay sayfası
- Quick view modal
- Sepete ekleme öncesi stok kontrolü
- Ürün düzenleme formu (mevcut değerleri getirme)

---

### POST /api/products

Yeni bir ürün oluşturur.

#### Request

```http
POST /api/products HTTP/1.1
Host: localhost:8081
Content-Type: application/json
Accept: application/json
Accept-Language: tr-TR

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

#### Request Body

| Alan | Tip | Zorunlu | Açıklama |
|------|-----|---------|----------|
| `name` | String | ✅ Evet | Ürün adı (2-255 karakter) |
| `description` | String | ❌ Hayır | Ürün açıklaması (max 1000 karakter) |
| `price` | BigDecimal | ✅ Evet | Ürün fiyatı (> 0) |
| `stockQuantity` | Integer | ✅ Evet | Stok miktarı (>= 0) |
| `imageUrl` | String | ❌ Hayır | Ürün resmi URL |
| `sku` | String | ❌ Hayır | Stok Kodu (benzersiz) |
| `categoryId` | Long | ❌ Hayır | Kategori ID |

#### Validasyon Kuralları

| Alan | Kural | Hata Mesajı |
|------|-------|-------------|
| `name` | Boş olamaz | "Ürün adı boş olamaz" |
| `name` | Min 2 karakter | "Ürün adı en az 2 karakter olmalıdır" |
| `name` | Max 255 karakter | "Ürün adı en fazla 255 karakter olabilir" |
| `description` | Max 1000 karakter | "Ürün açıklaması en fazla 1000 karakter olabilir" |
| `price` | Boş olamaz | "Fiyat boş olamaz" |
| `price` | Pozitif olmalı | "Fiyat pozitif olmalıdır" |
| `stockQuantity` | Boş olamaz | "Stok miktarı boş olamaz" |
| `stockQuantity` | >= 0 olmalı | "Stok miktarı negatif olamaz" |

#### İş Kuralları

| Kural | Hata Mesajı (TR) | Hata Mesajı (EN) |
|-------|------------------|------------------|
| SKU benzersiz olmalı | "Bu SKU kodu zaten kullanılmaktadır" | "This SKU code is already in use" |
| Kategori mevcut olmalı | "Kategori bulunamadı" | "Category not found" |
| Fiyat sıfırdan büyük olmalı | "Fiyat sıfırdan büyük olmalıdır" | "Price must be greater than zero" |
| Stok negatif olamaz | "Stok miktarı negatif olamaz" | "Stock quantity cannot be negative" |

#### Response - Başarılı

**Status:** `201 Created`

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

#### Response - Validasyon Hatası

**Status:** `400 Bad Request`

```json
{
  "status": 400,
  "message": "Validasyon hatası",
  "timestamp": "2026-02-03T10:30:00",
  "validationErrors": {
    "name": "Ürün adı boş olamaz",
    "price": "Fiyat pozitif olmalıdır",
    "stockQuantity": "Stok miktarı negatif olamaz"
  }
}
```

#### Response - İş Kuralı Hatası

**Status:** `400 Bad Request`

```json
{
  "status": 400,
  "message": "Bu SKU kodu zaten kullanılmaktadır",
  "timestamp": "2026-02-03T10:30:00"
}
```

#### cURL Örneği

```bash
curl -X POST "http://localhost:8081/api/products" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -d '{
    "name": "iPhone 15",
    "description": "Apple iPhone 15 256GB",
    "price": 45999.99,
    "stockQuantity": 50,
    "imageUrl": "https://example.com/iphone15.jpg",
    "sku": "APPL-IPH15-256",
    "categoryId": 1
  }'
```

#### JavaScript Örneği

```javascript
const newProduct = {
  name: "iPhone 15",
  description: "Apple iPhone 15 256GB",
  price: 45999.99,
  stockQuantity: 50,
  imageUrl: "https://example.com/iphone15.jpg",
  sku: "APPL-IPH15-256",
  categoryId: 1
};

const response = await fetch('http://localhost:8081/api/products', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  },
  body: JSON.stringify(newProduct)
});

if (!response.ok) {
  const error = await response.json();
  
  if (error.validationErrors) {
    // Form validasyon hataları
    Object.entries(error.validationErrors).forEach(([field, message]) => {
      showFieldError(field, message);
    });
  } else {
    // İş kuralı hatası
    showErrorToast(error.message);
  }
  return;
}

const createdProduct = await response.json();
console.log('Ürün oluşturuldu:', createdProduct);
```

#### Frontend Kullanım Alanları
- Admin panel ürün ekleme formu

---

### PUT /api/products

Mevcut bir ürünü günceller.

#### Request

```http
PUT /api/products HTTP/1.1
Host: localhost:8081
Content-Type: application/json
Accept: application/json
Accept-Language: tr-TR

{
  "id": 1,
  "name": "iPhone 15 Pro",
  "description": "Apple iPhone 15 Pro 256GB - Titanyum",
  "price": 54999.99,
  "stockQuantity": 45,
  "imageUrl": "https://example.com/iphone15pro.jpg",
  "sku": "APPL-IPH15P-256",
  "categoryId": 1
}
```

#### Request Body

| Alan | Tip | Zorunlu | Açıklama |
|------|-----|---------|----------|
| `id` | Long | ✅ Evet | Güncellenecek ürün ID |
| `name` | String | ✅ Evet | Yeni ürün adı |
| `description` | String | ❌ Hayır | Yeni ürün açıklaması |
| `price` | BigDecimal | ✅ Evet | Yeni fiyat |
| `stockQuantity` | Integer | ✅ Evet | Yeni stok miktarı |
| `imageUrl` | String | ❌ Hayır | Yeni resim URL |
| `sku` | String | ❌ Hayır | Yeni SKU (benzersiz olmalı) |
| `categoryId` | Long | ❌ Hayır | Yeni kategori ID |

#### İş Kuralları

| Kural | Hata Mesajı (TR) | Hata Mesajı (EN) |
|-------|------------------|------------------|
| Ürün mevcut olmalı | "Ürün bulunamadı" | "Product not found" |
| SKU başka üründe kullanılmamalı | "Bu SKU kodu zaten kullanılmaktadır" | "This SKU code is already in use" |
| Kategori mevcut olmalı | "Kategori bulunamadı" | "Category not found" |

#### Response - Başarılı

**Status:** `200 OK`

```json
{
  "id": 1,
  "name": "iPhone 15 Pro",
  "description": "Apple iPhone 15 Pro 256GB - Titanyum",
  "price": 54999.99,
  "stockQuantity": 45,
  "imageUrl": "https://example.com/iphone15pro.jpg",
  "sku": "APPL-IPH15P-256",
  "categoryId": 1,
  "categoryName": "Elektronik",
  "createdDate": "2026-02-03T10:30:00",
  "updatedDate": "2026-02-03T11:45:00",
  "isActive": true
}
```

#### Response - Hata

**Status:** `400 Bad Request`

```json
{
  "status": 400,
  "message": "Ürün bulunamadı",
  "timestamp": "2026-02-03T10:30:00"
}
```

#### cURL Örneği

```bash
curl -X PUT "http://localhost:8081/api/products" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -d '{
    "id": 1,
    "name": "iPhone 15 Pro",
    "description": "Apple iPhone 15 Pro 256GB - Titanyum",
    "price": 54999.99,
    "stockQuantity": 45,
    "imageUrl": "https://example.com/iphone15pro.jpg",
    "sku": "APPL-IPH15P-256",
    "categoryId": 1
  }'
```

#### JavaScript Örneği

```javascript
const updatedProduct = {
  id: 1,
  name: "iPhone 15 Pro",
  description: "Apple iPhone 15 Pro 256GB - Titanyum",
  price: 54999.99,
  stockQuantity: 45,
  imageUrl: "https://example.com/iphone15pro.jpg",
  sku: "APPL-IPH15P-256",
  categoryId: 1
};

const response = await fetch('http://localhost:8081/api/products', {
  method: 'PUT',
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  },
  body: JSON.stringify(updatedProduct)
});

if (!response.ok) {
  const error = await response.json();
  showErrorToast(error.message);
  return;
}

const result = await response.json();
console.log('Ürün güncellendi:', result);
```

#### Frontend Kullanım Alanları
- Admin panel ürün düzenleme formu
- Stok güncelleme
- Fiyat güncelleme

---

### DELETE /api/products/{id}

Belirtilen ürünü siler (soft delete).

#### Request

```http
DELETE /api/products/1 HTTP/1.1
Host: localhost:8081
Accept: application/json
Accept-Language: tr-TR
```

#### Path Parameters

| Parametre | Tip | Zorunlu | Açıklama |
|-----------|-----|---------|----------|
| `id` | Long | ✅ Evet | Silinecek ürün ID |

#### İş Kuralları

| Kural | Hata Mesajı (TR) | Hata Mesajı (EN) |
|-------|------------------|------------------|
| Ürün mevcut olmalı | "Ürün bulunamadı" | "Product not found" |

#### Response - Başarılı

**Status:** `204 No Content`

*(Response body yok)*

#### Response - Hata

**Status:** `400 Bad Request`

```json
{
  "status": 400,
  "message": "Ürün bulunamadı",
  "timestamp": "2026-02-03T10:30:00"
}
```

#### cURL Örneği

```bash
curl -X DELETE "http://localhost:8081/api/products/1" \
  -H "Accept: application/json"
```

#### JavaScript Örneği

```javascript
const productId = 1;

const response = await fetch(`http://localhost:8081/api/products/${productId}`, {
  method: 'DELETE',
  headers: {
    'Accept': 'application/json'
  }
});

if (response.status === 204) {
  console.log('Ürün silindi');
  refreshProductList();
} else {
  const error = await response.json();
  showErrorToast(error.message);
}
```

#### ⚠️ Önemli Notlar

1. **Soft Delete:** Silme işlemi fiziksel silme değildir. Kayıt veritabanında kalır, `isActive = false` yapılır.

2. **Kategori İlişkisi:** Ürün silindiğinde kategorideki ürün sayısı azalır. Kategori silinmez.

3. **Geri Alma:** Silinen ürünler backend'de `isActive = true` yapılarak geri alınabilir (henüz API endpoint'i yok).

---

## Hata Kodları

### HTTP Status Kodları

| Kod | Açıklama | Ne Zaman |
|-----|----------|----------|
| `200 OK` | Başarılı | GET (detay), PUT |
| `201 Created` | Oluşturuldu | POST |
| `204 No Content` | İçerik yok | DELETE |
| `400 Bad Request` | Hatalı istek | Validasyon/İş kuralı hatası |
| `500 Internal Server Error` | Sunucu hatası | Beklenmeyen hatalar |

### Hata Mesajları

| Mesaj Key | Türkçe | İngilizce |
|-----------|--------|-----------|
| `product.not.found` | Ürün bulunamadı | Product not found |
| `product.sku.exists` | Bu SKU kodu zaten kullanılmaktadır | This SKU code is already in use |
| `product.price.invalid` | Fiyat sıfırdan büyük olmalıdır | Price must be greater than zero |
| `product.stock.invalid` | Stok miktarı negatif olamaz | Stock quantity cannot be negative |
| `product.not.active` | Ürün aktif değil | Product is not active |
| `product.stock.insufficient` | Yeterli stok bulunmamaktadır. Mevcut stok: {0} | Insufficient stock available. Current stock: {0} |
| `product.name.min.length` | Ürün adı en az 2 karakter olmalıdır | Product name must be at least 2 characters |
| `product.name.max.length` | Ürün adı en fazla 255 karakter olabilir | Product name cannot exceed 255 characters |
| `product.description.max.length` | Ürün açıklaması en fazla 1000 karakter olabilir | Product description cannot exceed 1000 characters |

---

## Örnek Kullanım Senaryoları

### Senaryo 1: Ürün Listesi ve Filtreleme

```javascript
// 1. Tüm ürünleri getir
const productsResponse = await fetch('/api/products');
const products = await productsResponse.json();

// 2. Kategoriye göre filtrele (client-side)
const electronicsProducts = products.filter(p => p.categoryId === 1);

// 3. Fiyata göre sırala
const sortedByPrice = products.sort((a, b) => a.price - b.price);

// 4. Stokta olan ürünleri filtrele
const inStockProducts = products.filter(p => p.stockQuantity > 0);
```

### Senaryo 2: Ürün Detay ve Sepete Ekleme

```javascript
async function addToCart(productId, quantity) {
  // 1. Ürün detayını getir
  const response = await fetch(`/api/products/${productId}`);
  
  if (!response.ok) {
    showErrorToast('Ürün bulunamadı');
    return false;
  }
  
  const product = await response.json();
  
  // 2. Stok kontrolü
  if (product.stockQuantity < quantity) {
    showErrorToast(`Yeterli stok yok. Mevcut: ${product.stockQuantity}`);
    return false;
  }
  
  // 3. Aktiflik kontrolü
  if (!product.isActive) {
    showErrorToast('Bu ürün artık satışta değil');
    return false;
  }
  
  // 4. Sepete ekle
  addToCartLocal(product, quantity);
  showSuccessToast('Ürün sepete eklendi');
  return true;
}
```

### Senaryo 3: Admin Panel - Ürün CRUD

```javascript
class ProductService {
  
  async getAll() {
    const response = await fetch('/api/products');
    return response.json();
  }
  
  async getById(id) {
    const response = await fetch(`/api/products/${id}`);
    if (!response.ok) throw new Error('Ürün bulunamadı');
    return response.json();
  }
  
  async create(productData) {
    const response = await fetch('/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(productData)
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw error;
    }
    
    return response.json();
  }
  
  async update(productData) {
    const response = await fetch('/api/products', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(productData)
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw error;
    }
    
    return response.json();
  }
  
  async delete(id) {
    const response = await fetch(`/api/products/${id}`, {
      method: 'DELETE'
    });
    
    if (!response.ok && response.status !== 204) {
      const error = await response.json();
      throw new Error(error.message);
    }
    
    return true;
  }
}
```

### Senaryo 4: Form Validasyonu

```javascript
function validateProductForm(formData) {
  const errors = {};
  
  // Name validasyonu
  if (!formData.name || formData.name.trim() === '') {
    errors.name = 'Ürün adı boş olamaz';
  } else if (formData.name.length < 2) {
    errors.name = 'Ürün adı en az 2 karakter olmalıdır';
  } else if (formData.name.length > 255) {
    errors.name = 'Ürün adı en fazla 255 karakter olabilir';
  }
  
  // Description validasyonu
  if (formData.description && formData.description.length > 1000) {
    errors.description = 'Ürün açıklaması en fazla 1000 karakter olabilir';
  }
  
  // Price validasyonu
  if (formData.price === null || formData.price === undefined) {
    errors.price = 'Fiyat boş olamaz';
  } else if (formData.price <= 0) {
    errors.price = 'Fiyat pozitif olmalıdır';
  }
  
  // Stock validasyonu
  if (formData.stockQuantity === null || formData.stockQuantity === undefined) {
    errors.stockQuantity = 'Stok miktarı boş olamaz';
  } else if (formData.stockQuantity < 0) {
    errors.stockQuantity = 'Stok miktarı negatif olamaz';
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
}
```

---

## TypeScript Interface Tanımları

```typescript
// Request Types
interface CreateProductRequest {
  name: string;
  description?: string;
  price: number;
  stockQuantity: number;
  imageUrl?: string;
  sku?: string;
  categoryId?: number;
}

interface UpdateProductRequest {
  id: number;
  name: string;
  description?: string;
  price: number;
  stockQuantity: number;
  imageUrl?: string;
  sku?: string;
  categoryId?: number;
}

// Response Types
interface ProductResponse {
  id: number;
  name: string;
  description: string | null;
  price: number;
  stockQuantity: number;
  imageUrl: string | null;
  sku: string | null;
  categoryId: number | null;
  categoryName: string | null;
  createdDate: string; // ISO 8601
  updatedDate: string; // ISO 8601
  isActive: boolean;
}

interface ProductListResponse {
  id: number;
  name: string;
  description: string | null;
  price: number;
  stockQuantity: number;
  imageUrl: string | null;
  categoryId: number | null;
  categoryName: string | null;
}

// Error Response
interface ErrorResponse {
  status: number;
  message: string;
  timestamp: string;
  validationErrors?: Record<string, string>;
}
```

---

## React Hook Örneği

```typescript
// useProductApi.ts
import { useState, useCallback } from 'react';

interface Product {
  id: number;
  name: string;
  description: string | null;
  price: number;
  stockQuantity: number;
  imageUrl: string | null;
  categoryId: number | null;
  categoryName: string | null;
}

interface CreateProductData {
  name: string;
  description?: string;
  price: number;
  stockQuantity: number;
  imageUrl?: string;
  sku?: string;
  categoryId?: number;
}

export const useProductApi = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getProducts = useCallback(async (): Promise<Product[]> => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch('/api/products');
      if (!response.ok) throw new Error('Ürünler yüklenemedi');
      return await response.json();
    } catch (err) {
      setError(err.message);
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  const getProduct = useCallback(async (id: number): Promise<Product | null> => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`/api/products/${id}`);
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message);
      }
      return await response.json();
    } catch (err) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const createProduct = useCallback(async (data: CreateProductData) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });

      const responseData = await response.json();
      
      if (!response.ok) {
        if (responseData.validationErrors) {
          return { success: false, validationErrors: responseData.validationErrors };
        }
        throw new Error(responseData.message);
      }

      return { success: true, data: responseData };
    } catch (err) {
      setError(err.message);
      return { success: false, message: err.message };
    } finally {
      setLoading(false);
    }
  }, []);

  const updateProduct = useCallback(async (data: CreateProductData & { id: number }) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/products', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message);
      }

      return await response.json();
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteProduct = useCallback(async (id: number) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`/api/products/${id}`, {
        method: 'DELETE'
      });

      if (!response.ok && response.status !== 204) {
        const errorData = await response.json();
        throw new Error(errorData.message);
      }

      return true;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    loading,
    error,
    getProducts,
    getProduct,
    createProduct,
    updateProduct,
    deleteProduct
  };
};
```

---

## Fiyat Formatı Notları

### Backend'den Gelen Format
- Tip: `BigDecimal`
- Örnek: `45999.99`

### Frontend Gösterim
```javascript
// Türk Lirası formatında göster
const formatPrice = (price) => {
  return new Intl.NumberFormat('tr-TR', {
    style: 'currency',
    currency: 'TRY'
  }).format(price);
};

// Örnek: ₺45.999,99
console.log(formatPrice(45999.99));
```

### Form Input için
```javascript
// Input'tan gelen değeri number'a çevir
const parsePrice = (value) => {
  // Türkçe format: 45.999,99 -> 45999.99
  return parseFloat(value.replace(/\./g, '').replace(',', '.'));
};
```

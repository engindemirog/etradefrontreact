# Category API Documentation

> **Base URL:** `http://localhost:8081/api/categories`  
> **Version:** 1.0  
> **Last Updated:** 3 Şubat 2026

---

## 📋 İçindekiler

1. [Genel Bilgi](#genel-bilgi)
2. [Veri Modelleri](#veri-modelleri)
3. [Endpoints](#endpoints)
   - [GET /api/categories](#get-apicategories)
   - [GET /api/categories/{id}](#get-apicategoriesid)
   - [POST /api/categories](#post-apicategories)
   - [PUT /api/categories](#put-apicategories)
   - [DELETE /api/categories/{id}](#delete-apicategoriesid)
4. [Hata Kodları](#hata-kodları)
5. [Örnek Kullanım Senaryoları](#örnek-kullanım-senaryoları)

---

## Genel Bilgi

Category API, e-ticaret uygulamasındaki ürün kategorilerinin yönetimini sağlar.

### Özellikler
- ✅ CRUD işlemleri (Create, Read, Update, Delete)
- ✅ Soft Delete (kayıtlar fiziksel olarak silinmez)
- ✅ İsim benzersizliği kontrolü (case-insensitive)
- ✅ Ürün bağımlılık kontrolü (silme işleminde)
- ✅ Çoklu dil desteği (TR/EN)

### HTTP Headers

| Header | Zorunlu | Açıklama | Örnek |
|--------|---------|----------|-------|
| `Content-Type` | Evet (POST/PUT) | Request body formatı | `application/json` |
| `Accept` | Hayır | Response formatı | `application/json` |
| `Accept-Language` | Hayır | Dil tercihi | `tr-TR`, `en-US` |

---

## Veri Modelleri

### Category Entity

| Alan | Tip | Açıklama | Nullable |
|------|-----|----------|----------|
| `id` | Long | Benzersiz kimlik | Hayır |
| `name` | String | Kategori adı | Hayır |
| `description` | String | Kategori açıklaması | Evet |
| `createdDate` | LocalDateTime | Oluşturulma tarihi | Hayır |
| `updatedDate` | LocalDateTime | Son güncelleme tarihi | Hayır |
| `deletedDate` | LocalDateTime | Silinme tarihi | Evet |
| `isActive` | boolean | Aktiflik durumu | Hayır |

---

### Request Models

#### CreateCategoryRequest

```json
{
  "name": "string",
  "description": "string"
}
```

| Alan | Tip | Zorunlu | Validasyon | Hata Mesajı |
|------|-----|---------|------------|-------------|
| `name` | String | ✅ Evet | @NotBlank | "Kategori adı boş olamaz" |
| `description` | String | ❌ Hayır | - | - |

---

#### UpdateCategoryRequest

```json
{
  "id": 0,
  "name": "string",
  "description": "string"
}
```

| Alan | Tip | Zorunlu | Validasyon | Hata Mesajı |
|------|-----|---------|------------|-------------|
| `id` | Long | ✅ Evet | @NotNull | "ID boş olamaz" |
| `name` | String | ✅ Evet | @NotBlank | "Kategori adı boş olamaz" |
| `description` | String | ❌ Hayır | - | - |

---

### Response Models

#### CategoryResponse (Detay)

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

| Alan | Tip | Açıklama |
|------|-----|----------|
| `id` | Long | Kategori ID |
| `name` | String | Kategori adı |
| `description` | String | Kategori açıklaması |
| `createdDate` | LocalDateTime | Oluşturulma tarihi (ISO 8601) |
| `updatedDate` | LocalDateTime | Son güncelleme tarihi (ISO 8601) |
| `isActive` | boolean | Aktiflik durumu |

---

#### CategoryListResponse (Liste)

```json
{
  "id": 1,
  "name": "Elektronik",
  "description": "Elektronik ürünler kategorisi"
}
```

| Alan | Tip | Açıklama |
|------|-----|----------|
| `id` | Long | Kategori ID |
| `name` | String | Kategori adı |
| `description` | String | Kategori açıklaması |

---

## Endpoints

### GET /api/categories

Tüm aktif kategorileri listeler.

#### Request

```http
GET /api/categories HTTP/1.1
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
    "name": "Elektronik",
    "description": "Elektronik ürünler"
  },
  {
    "id": 2,
    "name": "Giyim",
    "description": "Giyim ürünleri"
  },
  {
    "id": 3,
    "name": "Ev & Yaşam",
    "description": "Ev ve yaşam ürünleri"
  }
]
```

#### cURL Örneği

```bash
curl -X GET "http://localhost:8081/api/categories" \
  -H "Accept: application/json" \
  -H "Accept-Language: tr-TR"
```

#### JavaScript Örneği

```javascript
const response = await fetch('http://localhost:8081/api/categories', {
  method: 'GET',
  headers: {
    'Accept': 'application/json',
    'Accept-Language': 'tr-TR'
  }
});

const categories = await response.json();
console.log(categories);
```

#### Frontend Kullanım Alanları
- Kategori dropdown/select listesi
- Sidebar kategori menüsü
- Ürün filtreleme kategorileri
- Admin panel kategori listesi

---

### GET /api/categories/{id}

Belirtilen ID'ye sahip kategorinin detaylarını getirir.

#### Request

```http
GET /api/categories/1 HTTP/1.1
Host: localhost:8081
Accept: application/json
Accept-Language: tr-TR
```

#### Path Parameters

| Parametre | Tip | Zorunlu | Açıklama |
|-----------|-----|---------|----------|
| `id` | Long | ✅ Evet | Kategori ID |

#### Response - Başarılı

**Status:** `200 OK`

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

#### Response - Hata

**Status:** `400 Bad Request`

```json
{
  "status": 400,
  "message": "Kategori bulunamadı",
  "timestamp": "2026-02-03T10:30:00"
}
```

#### cURL Örneği

```bash
curl -X GET "http://localhost:8081/api/categories/1" \
  -H "Accept: application/json"
```

#### JavaScript Örneği

```javascript
const categoryId = 1;
const response = await fetch(`http://localhost:8081/api/categories/${categoryId}`);

if (!response.ok) {
  const error = await response.json();
  throw new Error(error.message);
}

const category = await response.json();
console.log(category);
```

#### Frontend Kullanım Alanları
- Kategori detay sayfası
- Kategori düzenleme formu (mevcut değerleri getirme)
- Breadcrumb oluşturma

---

### POST /api/categories

Yeni bir kategori oluşturur.

#### Request

```http
POST /api/categories HTTP/1.1
Host: localhost:8081
Content-Type: application/json
Accept: application/json
Accept-Language: tr-TR

{
  "name": "Elektronik",
  "description": "Elektronik ürünler kategorisi"
}
```

#### Request Body

| Alan | Tip | Zorunlu | Açıklama |
|------|-----|---------|----------|
| `name` | String | ✅ Evet | Kategori adı (benzersiz olmalı) |
| `description` | String | ❌ Hayır | Kategori açıklaması |

#### Validasyon Kuralları

| Alan | Kural | Hata Mesajı |
|------|-------|-------------|
| `name` | Boş olamaz | "Kategori adı boş olamaz" |

#### İş Kuralları

| Kural | Hata Mesajı (TR) | Hata Mesajı (EN) |
|-------|------------------|------------------|
| Aynı isimde kategori olamaz | "Bu isimde bir kategori zaten mevcut" | "A category with this name already exists" |

#### Response - Başarılı

**Status:** `201 Created`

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

#### Response - Validasyon Hatası

**Status:** `400 Bad Request`

```json
{
  "status": 400,
  "message": "Validasyon hatası",
  "timestamp": "2026-02-03T10:30:00",
  "validationErrors": {
    "name": "Kategori adı boş olamaz"
  }
}
```

#### Response - İş Kuralı Hatası

**Status:** `400 Bad Request`

```json
{
  "status": 400,
  "message": "Bu isimde bir kategori zaten mevcut",
  "timestamp": "2026-02-03T10:30:00"
}
```

#### cURL Örneği

```bash
curl -X POST "http://localhost:8081/api/categories" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -d '{
    "name": "Elektronik",
    "description": "Elektronik ürünler kategorisi"
  }'
```

#### JavaScript Örneği

```javascript
const newCategory = {
  name: "Elektronik",
  description: "Elektronik ürünler kategorisi"
};

const response = await fetch('http://localhost:8081/api/categories', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  },
  body: JSON.stringify(newCategory)
});

if (!response.ok) {
  const error = await response.json();
  
  if (error.validationErrors) {
    // Form validasyon hataları
    Object.entries(error.validationErrors).forEach(([field, message]) => {
      console.error(`${field}: ${message}`);
    });
  } else {
    // İş kuralı hatası
    console.error(error.message);
  }
  return;
}

const createdCategory = await response.json();
console.log('Kategori oluşturuldu:', createdCategory);
```

#### Frontend Kullanım Alanları
- Admin panel kategori ekleme formu
- Hızlı kategori oluşturma modal

---

### PUT /api/categories

Mevcut bir kategoriyi günceller.

#### Request

```http
PUT /api/categories HTTP/1.1
Host: localhost:8081
Content-Type: application/json
Accept: application/json
Accept-Language: tr-TR

{
  "id": 1,
  "name": "Elektronik Cihazlar",
  "description": "Güncellenmiş açıklama"
}
```

#### Request Body

| Alan | Tip | Zorunlu | Açıklama |
|------|-----|---------|----------|
| `id` | Long | ✅ Evet | Güncellenecek kategori ID |
| `name` | String | ✅ Evet | Yeni kategori adı |
| `description` | String | ❌ Hayır | Yeni kategori açıklaması |

#### İş Kuralları

| Kural | Hata Mesajı (TR) | Hata Mesajı (EN) |
|-------|------------------|------------------|
| Kategori mevcut olmalı | "Kategori bulunamadı" | "Category not found" |
| Başka kategoride aynı isim olamaz | "Bu isimde bir kategori zaten mevcut" | "A category with this name already exists" |

#### Response - Başarılı

**Status:** `200 OK`

```json
{
  "id": 1,
  "name": "Elektronik Cihazlar",
  "description": "Güncellenmiş açıklama",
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
  "message": "Kategori bulunamadı",
  "timestamp": "2026-02-03T10:30:00"
}
```

#### cURL Örneği

```bash
curl -X PUT "http://localhost:8081/api/categories" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -d '{
    "id": 1,
    "name": "Elektronik Cihazlar",
    "description": "Güncellenmiş açıklama"
  }'
```

#### JavaScript Örneği

```javascript
const updatedCategory = {
  id: 1,
  name: "Elektronik Cihazlar",
  description: "Güncellenmiş açıklama"
};

const response = await fetch('http://localhost:8081/api/categories', {
  method: 'PUT',
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  },
  body: JSON.stringify(updatedCategory)
});

if (!response.ok) {
  const error = await response.json();
  console.error(error.message);
  return;
}

const result = await response.json();
console.log('Kategori güncellendi:', result);
```

#### Frontend Kullanım Alanları
- Admin panel kategori düzenleme formu

---

### DELETE /api/categories/{id}

Belirtilen kategoriyi siler (soft delete).

#### Request

```http
DELETE /api/categories/1 HTTP/1.1
Host: localhost:8081
Accept: application/json
Accept-Language: tr-TR
```

#### Path Parameters

| Parametre | Tip | Zorunlu | Açıklama |
|-----------|-----|---------|----------|
| `id` | Long | ✅ Evet | Silinecek kategori ID |

#### İş Kuralları

| Kural | Hata Mesajı (TR) | Hata Mesajı (EN) |
|-------|------------------|------------------|
| Kategori mevcut olmalı | "Kategori bulunamadı" | "Category not found" |
| Aktif ürünü olmamalı | "Bu kategoriye ait aktif ürünler bulunmaktadır. Önce ürünleri silmelisiniz." | "This category has active products. Please delete the products first." |

#### Response - Başarılı

**Status:** `204 No Content`

*(Response body yok)*

#### Response - Hata

**Status:** `400 Bad Request`

```json
{
  "status": 400,
  "message": "Bu kategoriye ait aktif ürünler bulunmaktadır. Önce ürünleri silmelisiniz.",
  "timestamp": "2026-02-03T10:30:00"
}
```

#### cURL Örneği

```bash
curl -X DELETE "http://localhost:8081/api/categories/1" \
  -H "Accept: application/json"
```

#### JavaScript Örneği

```javascript
const categoryId = 1;

const response = await fetch(`http://localhost:8081/api/categories/${categoryId}`, {
  method: 'DELETE',
  headers: {
    'Accept': 'application/json'
  }
});

if (response.status === 204) {
  console.log('Kategori silindi');
} else {
  const error = await response.json();
  console.error(error.message);
}
```

#### ⚠️ Önemli Notlar

1. **Soft Delete:** Silme işlemi fiziksel silme değildir. Kayıt veritabanında kalır, `isActive = false` yapılır.

2. **Ürün Bağımlılığı:** Kategoriye bağlı aktif ürünler varsa silme işlemi engellenir. Önce ürünler silinmeli veya başka kategoriye taşınmalıdır.

3. **Geri Alma:** Silinen kategoriler backend'de `isActive = true` yapılarak geri alınabilir (henüz API endpoint'i yok).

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
| `category.not.found` | Kategori bulunamadı | Category not found |
| `category.name.exists` | Bu isimde bir kategori zaten mevcut | A category with this name already exists |
| `category.has.products` | Bu kategoriye ait aktif ürünler bulunmaktadır. Önce ürünleri silmelisiniz. | This category has active products. Please delete the products first. |
| `category.not.active` | Kategori aktif değil | Category is not active |

---

## Örnek Kullanım Senaryoları

### Senaryo 1: Kategori Listesi ve Detay

```javascript
// 1. Tüm kategorileri getir
const categoriesResponse = await fetch('/api/categories');
const categories = await categoriesResponse.json();

// 2. Seçilen kategorinin detayını getir
const selectedId = categories[0].id;
const detailResponse = await fetch(`/api/categories/${selectedId}`);
const categoryDetail = await detailResponse.json();

console.log('Seçilen kategori:', categoryDetail.name);
console.log('Oluşturulma tarihi:', categoryDetail.createdDate);
```

### Senaryo 2: Kategori CRUD İşlemleri

```javascript
// 1. Yeni kategori oluştur
const createResponse = await fetch('/api/categories', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ name: 'Yeni Kategori', description: 'Açıklama' })
});
const newCategory = await createResponse.json();

// 2. Kategoriyi güncelle
const updateResponse = await fetch('/api/categories', {
  method: 'PUT',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ 
    id: newCategory.id, 
    name: 'Güncellenmiş Kategori', 
    description: 'Yeni açıklama' 
  })
});

// 3. Kategoriyi sil
await fetch(`/api/categories/${newCategory.id}`, {
  method: 'DELETE'
});
```

### Senaryo 3: Hata Yönetimi

```javascript
async function createCategory(name, description) {
  try {
    const response = await fetch('/api/categories', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, description })
    });

    if (!response.ok) {
      const error = await response.json();
      
      if (error.validationErrors) {
        // Form alanlarına hata mesajlarını göster
        return { success: false, fieldErrors: error.validationErrors };
      } else {
        // Genel hata mesajı göster (toast)
        return { success: false, message: error.message };
      }
    }

    const category = await response.json();
    return { success: true, data: category };
    
  } catch (error) {
    return { success: false, message: 'Bağlantı hatası' };
  }
}

// Kullanım
const result = await createCategory('Elektronik', 'Açıklama');
if (result.success) {
  showSuccessToast('Kategori oluşturuldu');
  redirectToList();
} else if (result.fieldErrors) {
  showFieldErrors(result.fieldErrors);
} else {
  showErrorToast(result.message);
}
```

---

## TypeScript Interface Tanımları

```typescript
// Request Types
interface CreateCategoryRequest {
  name: string;
  description?: string;
}

interface UpdateCategoryRequest {
  id: number;
  name: string;
  description?: string;
}

// Response Types
interface CategoryResponse {
  id: number;
  name: string;
  description: string | null;
  createdDate: string; // ISO 8601
  updatedDate: string; // ISO 8601
  isActive: boolean;
}

interface CategoryListResponse {
  id: number;
  name: string;
  description: string | null;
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
// useCategoryApi.ts
import { useState, useCallback } from 'react';

interface Category {
  id: number;
  name: string;
  description: string | null;
}

export const useCategoryApi = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getCategories = useCallback(async (): Promise<Category[]> => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch('/api/categories');
      if (!response.ok) throw new Error('Kategoriler yüklenemedi');
      return await response.json();
    } catch (err) {
      setError(err.message);
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  const createCategory = useCallback(async (name: string, description?: string) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/categories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, description })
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

  const deleteCategory = useCallback(async (id: number) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`/api/categories/${id}`, {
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
    getCategories,
    createCategory,
    deleteCategory
  };
};
```

# Angular Dynamic Forms Monorepo

Một thư viện Angular mạnh mẽ giúp tạo form động từ cấu hình JSON, được tổ chức theo kiến trúc monorepo hiện đại, module hóa cao.

## 📦 Các Package

Hệ thống được chia thành 3 package độc lập:

1.  **`@dynamic-forms/core`**: Chứa core engine, các directive, service, token và models.
2.  **`@dynamic-forms/ui-basic`**: Chứa các component form cơ bản (Input, Select, Date) sử dụng HTML/CSS thuần.
3.  **`@dynamic-forms/ui-material`**: Chứa các component form sử dụng thư viện **Angular Material**.

##  Cài đặt & Sử dụng

### 1. Cấu hình App

Trong `app.config.ts`, cung cấp engine và chọn theme bạn muốn sử dụng:

```typescript
import { provideDynamicForms } from '@dynamic-forms/core';
import { MATERIAL_DYNAMIC_COMPONENTS } from '@dynamic-forms/ui-material';

export const appConfig: ApplicationConfig = {
  providers: [
    // ...
    provideDynamicForms(MATERIAL_DYNAMIC_COMPONENTS)
  ]
};
```

### 2. Định nghĩa Form Config

```typescript
import { FieldConfig } from '@dynamic-forms/core';

formConfig: FieldConfig[] = [
  {
    type: 'input',
    name: 'username',
    label: 'Tên đăng nhập',
    inputType: 'text',
    validations: [{ name: 'required', message: 'Bắt buộc nhập!' }]
  },
  {
    type: 'select',
    name: 'role',
    label: 'Chức vụ',
    options: [
      { label: 'Admin', value: 'admin' },
      { label: 'User', value: 'user' }
    ]
  }
];
```

### 3. Hiển thị Form trong Template

```html
<lib-dynamic-form 
  [config]="formConfig" 
  (submitForm)="onFormSubmit($event)">
</lib-dynamic-form>
```

## Phát triển (Development)

### Các lệnh Build

Thư viện hỗ trợ build độc lập từng package:

-   `npm run build:core`: Build core engine.
-   `npm run build:ui-basic`: Build theme Basic.
-   `npm run build:ui-material`: Build theme Material.
-   `npm run build:all`: Build tất cả theo đúng thứ tự phụ thuộc.

### Cấu trúc Project

```text
projects/
├── core/           # @dynamic-forms/core
├── ui-basic/       # @dynamic-forms/ui-basic
└── ui-material/    # @dynamic-forms/ui-material
```

## 📄 License
MIT

import { Component, signal } from '@angular/core';
import { Validators } from '@angular/forms';
import { FieldConfig, DynamicFormComponent } from '@dynamic-forms/core';
import { MATERIAL_DYNAMIC_COMPONENTS } from '@dynamic-forms/ui-material';
import { BASIC_DYNAMIC_COMPONENTS } from '@dynamic-forms/ui-basic';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [DynamicFormComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'demo';

  formConfig = signal<FieldConfig[]>([
    {
      type: 'input',
      name: 'username',
      label: 'Tên đăng nhập',
      inputType: 'text',
      validations: [
        {
          name: 'required',
          validator: Validators.required,
          message: 'Tên đăng nhập không được để trống!'
        }
      ]
    },
    {
      type: 'select',
      name: 'role',
      label: 'Phân quyền',
      options: [
        { label: 'Quản trị viên', value: 'admin' },
        { label: 'Người dùng', value: 'user' }
      ]
    }
  ]);

  basicTheme = BASIC_DYNAMIC_COMPONENTS;
  materialTheme = MATERIAL_DYNAMIC_COMPONENTS;
  currentTheme = signal(MATERIAL_DYNAMIC_COMPONENTS);

  // Giả lập lấy dữ liệu từ API
  loadRolesFromApi() {
    setTimeout(() => {
      this.formConfig.update(config => {
        const newConfig = [...config];
        const roleField = newConfig.find(f => f.name === 'role');
        if (roleField) {
          roleField.options = [
            { label: 'Admin (API)', value: 'admin' },
            { label: 'User (API)', value: 'user' },
            { label: 'Guest (API)', value: 'guest' }
          ];
        }
        return newConfig;
      });
    }, 1000);
  }
  ngOnInit() {
    this.loadRolesFromApi();
  }

  onFormSubmit(value: any) {
    console.log('Form Submitted:', value);
    alert('Dữ liệu Submit:\n' + JSON.stringify(value, null, 2));
  }
}

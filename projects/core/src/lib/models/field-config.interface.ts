import { ValidatorFn } from '@angular/forms';

export interface ValidatorConfig {
  name: string;
  validator: ValidatorFn;
  message: string;
}

export interface FieldConfig {
  type: string;             // e.g., 'input', 'select', 'date'
  name: string;             // form control name
  label?: string;           // display label
  value?: any;              // initial value
  options?: any[];          // for select dropdowns
  validations?: ValidatorConfig[]; // validation rules
  inputType?: string;       // e.g., 'text', 'email', 'number' (for input component)
  cssClass?: string;        // custom CSS class for the input element
  containerClass?: string;   // custom CSS class for the field container
}

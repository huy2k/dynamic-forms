import { DynamicFormComponentMap } from '@dynamic-forms/core';
import { MatInputComponent } from './mat-input/mat-input.component';
import { MatSelectComponent } from './mat-select/mat-select.component';
import { MatDateComponent } from './mat-date/mat-date.component';

export const MATERIAL_DYNAMIC_COMPONENTS: DynamicFormComponentMap = {
  input: MatInputComponent,
  select: MatSelectComponent,
  date: MatDateComponent
};

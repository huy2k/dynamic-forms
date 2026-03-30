import { DynamicFormComponentMap } from '@dynamic-forms/core';
import { InputComponent } from './input/input.component';
import { SelectComponent } from './select/select.component';
import { DateComponent } from './date/date.component';

export const BASIC_DYNAMIC_COMPONENTS: DynamicFormComponentMap = {
  input: InputComponent,
  select: SelectComponent,
  date: DateComponent
};

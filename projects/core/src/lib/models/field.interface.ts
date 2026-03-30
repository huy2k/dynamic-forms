import { FormGroup } from '@angular/forms';
import { FieldConfig } from './field-config.interface';
import { InputSignal } from '@angular/core';

export interface Field {
  config: InputSignal<FieldConfig>;
  group: InputSignal<FormGroup>;
}

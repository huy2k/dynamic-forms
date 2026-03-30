import { Injectable } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FieldConfig } from '../models/field-config.interface';

@Injectable({
  providedIn: 'root'
})
export class FormEngineService {
  constructor(private fb: FormBuilder) {}

  createForm(config: FieldConfig[]): FormGroup {
    const group = this.fb.group({});
    
    config.forEach(field => {
      const control = this.fb.control(
        field.value !== undefined ? field.value : null,
        this.bindValidations(field.validations || [])
      );
      group.addControl(field.name, control);
    });

    return group;
  }

  private bindValidations(validations: any[]) {
    if (validations.length > 0) {
      const validList: any[] = [];
      validations.forEach(valid => {
        validList.push(valid.validator);
      });
      return Validators.compose(validList);
    }
    return null;
  }
}

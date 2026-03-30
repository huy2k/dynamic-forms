import { Component, input } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Field, FieldConfig } from '@dynamic-forms/core';

@Component({
  selector: 'lib-select',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="dynamic-field select" [formGroup]="group()" [ngClass]="config().containerClass || ''">
      <label>{{ config().label }}</label>
      <select [attr.id]="config().name" [formControlName]="config().name" [ngClass]="config().cssClass || ''">
        <option value="">-- Select --</option>
        @for (option of config().options; track option.value) {
          <option [value]="option.value">
            {{ option.label }}
          </option>
        }
      </select>
      @if (group().get(config().name)?.invalid && group().get(config().name)?.touched) {
        <div class="error-container">
          @for (validation of config().validations; track validation.name) {
            @if (group().get(config().name)?.hasError(validation.name)) {
              <small class="error-message">{{ validation.message }}</small>
            }
          }
        </div>
      }
    </div>
  `,
  styles: [`
    .dynamic-field { margin-bottom: 1rem; display: flex; flex-direction: column; }
    label { font-weight: bold; margin-bottom: 0.25rem; }
    select { padding: 0.5rem; border: 1px solid #ccc; border-radius: 4px; }
    .error-message { color: red; font-size: 0.8rem; margin-top: 0.25rem; }
  `]
})
export class SelectComponent implements Field {
  config = input.required<FieldConfig>();
  group = input.required<FormGroup>();
}

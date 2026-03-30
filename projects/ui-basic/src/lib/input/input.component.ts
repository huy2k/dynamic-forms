import { Component, input } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Field, FieldConfig } from '@dynamic-forms/core';

@Component({
  selector: 'lib-input',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="dynamic-field input" [formGroup]="group()" [ngClass]="config().containerClass || ''">
      <label>{{ config().label }}</label>
      <input
        [type]="config().inputType || 'text'"
        [attr.id]="config().name"
        [formControlName]="config().name"
        [ngClass]="config().cssClass || ''"
      />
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
    input { padding: 0.5rem; border: 1px solid #ccc; border-radius: 4px; }
    .error-message { color: red; font-size: 0.8rem; margin-top: 0.25rem; }
  `]
})
export class InputComponent implements Field {
  config = input.required<FieldConfig>();
  group = input.required<FormGroup>();
}

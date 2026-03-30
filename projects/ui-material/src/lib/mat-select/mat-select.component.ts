import { Component, input } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { Field, FieldConfig } from '@dynamic-forms/core';

@Component({
  selector: 'lib-mat-select',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatSelectModule, MatFormFieldModule],
  template: `
    <mat-form-field class="dynamic-field" [formGroup]="group()" [ngClass]="config().containerClass || ''">
      <mat-label>{{ config().label }}</mat-label>
      <mat-select [attr.id]="config().name" [formControlName]="config().name" [ngClass]="config().cssClass || ''">
        <mat-option value="">-- Select --</mat-option>
        @for (option of config().options; track option.value) {
          <mat-option [value]="option.value">
            {{ option.label }}
          </mat-option>
        }
      </mat-select>
      @if (group().get(config().name)?.invalid && group().get(config().name)?.touched) {
        <mat-error>
          @for (validation of config().validations; track validation.name) {
            @if (group().get(config().name)?.hasError(validation.name)) {
              {{ validation.message }}
            }
          }
        </mat-error>
      }
    </mat-form-field>
  `,
  styles: [`
    .dynamic-field { width: 100%; margin-bottom: 1rem; }
  `]
})
export class MatSelectComponent implements Field {
  config = input.required<FieldConfig>();
  group = input.required<FormGroup>();
}

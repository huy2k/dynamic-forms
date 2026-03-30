import { Component, input } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { Field, FieldConfig } from '@dynamic-forms/core';

@Component({
  selector: 'lib-mat-input',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatInputModule, MatFormFieldModule],
  template: `
    <mat-form-field class="dynamic-field" [formGroup]="group()" [ngClass]="config().containerClass || ''">
      <mat-label>{{ config().label }}</mat-label>
      <input
        matInput
        [type]="config().inputType || 'text'"
        [attr.id]="config().name"
        [formControlName]="config().name"
        [ngClass]="config().cssClass || ''"
      />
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
export class MatInputComponent implements Field {
  config = input.required<FieldConfig>();
  group = input.required<FormGroup>();
}

import { Component, input } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { provideNativeDateAdapter } from '@angular/material/core';
import { Field, FieldConfig } from '@dynamic-forms/core';

@Component({
  selector: 'lib-mat-date',
  standalone: true,
  providers: [provideNativeDateAdapter()],
  imports: [CommonModule, ReactiveFormsModule, MatInputModule, MatFormFieldModule, MatDatepickerModule],
  template: `
    <mat-form-field class="dynamic-field" [formGroup]="group()" [ngClass]="config().containerClass || ''">
      <mat-label>{{ config().label }}</mat-label>
      <input
        matInput
        [matDatepicker]="picker"
        [attr.id]="config().name"
        [formControlName]="config().name"
        [ngClass]="config().cssClass || ''"
      />
      <mat-datepicker-toggle matIconSuffix [for]="picker"></mat-datepicker-toggle>
      <mat-datepicker #picker></mat-datepicker>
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
export class MatDateComponent implements Field {
  config = input.required<FieldConfig>();
  group = input.required<FormGroup>();
}

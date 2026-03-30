import { Component, input, output, inject } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { FormEngineService } from '../../services/form-engine.service';
import { FieldConfig } from '../../models/field-config.interface';
import { DynamicFieldDirective } from '../../directives/dynamic-field.directive';
import { DynamicFormComponentMap } from '../../tokens/dynamic-form.tokens';

@Component({
  selector: 'lib-dynamic-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, DynamicFieldDirective],
  template: `
    <form class="dynamic-form" [formGroup]="form" (ngSubmit)="onSubmit()">
      @for (field of config(); track field.name) {
        <ng-template dynamicField [config]="field" [group]="form" [customMap]="theme() ?? null"></ng-template>
      }
      <button type="submit" [disabled]="form.invalid">Submit</button>
    </form>
  `,
  styles: [`
    .dynamic-form {
      padding: 1rem;
      border: 1px solid #ccc;
      border-radius: 8px;
    }
    button {
      padding: 0.5rem 1rem;
      background-color: #007bff;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
    }
    button:disabled {
      background-color: #aaa;
      cursor: not-allowed;
    }
  `]
})
export class DynamicFormComponent {
  config = input.required<FieldConfig[]>();
  theme = input<DynamicFormComponentMap | null>();
  submitForm = output<any>();

  private formEngine = inject(FormEngineService);
  
  // Initialize form using the config signal
  get form(): FormGroup {
    if (!this._form || this._lastConfig !== this.config()) {
      this._form = this.formEngine.createForm(this.config());
      this._lastConfig = this.config();
    }
    return this._form;
  }
  
  private _form!: FormGroup;
  private _lastConfig!: FieldConfig[];

  onSubmit() {
    if (this.form.valid) {
      this.submitForm.emit(this.form.value);
    }
  }
}

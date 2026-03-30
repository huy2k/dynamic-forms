import { Directive, input, ViewContainerRef, Type, Inject, effect } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { FieldConfig } from '../models/field-config.interface';
import { Field } from '../models/field.interface';
import { DYNAMIC_FORM_COMPONENTS, DynamicFormComponentMap } from '../tokens/dynamic-form.tokens';

@Directive({
  selector: '[dynamicField]',
  standalone: true
})
export class DynamicFieldDirective {
  config = input.required<FieldConfig>();
  group = input.required<FormGroup>();
  customMap = input<DynamicFormComponentMap | null>(null);

  constructor(
    private container: ViewContainerRef,
    @Inject(DYNAMIC_FORM_COMPONENTS) private globalComponentMap: DynamicFormComponentMap
  ) {
    effect(() => {
      this.loadComponent();
    });
  }

  private loadComponent() {
    this.container.clear();
    const mapToUse = this.customMap() || this.globalComponentMap;
    const componentToLoad = mapToUse[this.config().type];
    
    if (!componentToLoad) {
      console.warn(`No component found for type: ${this.config().type}`);
      return;
    }

    const componentRef = this.container.createComponent(componentToLoad);
    componentRef.setInput('config', this.config());
    componentRef.setInput('group', this.group());
  }
}

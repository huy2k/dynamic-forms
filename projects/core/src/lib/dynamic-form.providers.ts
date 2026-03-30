import { Provider } from '@angular/core';
import { DYNAMIC_FORM_COMPONENTS, DynamicFormComponentMap } from './tokens/dynamic-form.tokens';

/**
 * Provides the components to be used by the dynamic form library.
 * You MUST pass a component map (e.g., BASIC_DYNAMIC_COMPONENTS or MATERIAL_DYNAMIC_COMPONENTS).
 */
export function provideDynamicForms(componentMap: DynamicFormComponentMap): Provider[] {
  return [
    {
      provide: DYNAMIC_FORM_COMPONENTS,
      useValue: componentMap
    }
  ];
}

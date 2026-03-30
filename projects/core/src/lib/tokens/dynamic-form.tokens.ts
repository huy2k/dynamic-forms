import { InjectionToken, Type } from '@angular/core';
import { Field } from '../models/field.interface';

export type DynamicFormComponentMap = { [type: string]: Type<Field> };

export const DYNAMIC_FORM_COMPONENTS = new InjectionToken<DynamicFormComponentMap>('DYNAMIC_FORM_COMPONENTS');

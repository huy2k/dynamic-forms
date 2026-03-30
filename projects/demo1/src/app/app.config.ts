import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideDynamicForms } from '@dynamic-forms/core';
import { MATERIAL_DYNAMIC_COMPONENTS } from '@dynamic-forms/ui-material';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideAnimations(),
    provideDynamicForms(MATERIAL_DYNAMIC_COMPONENTS)
  ]
};

import { registerLocaleData } from '@angular/common';
import localeJa from '@angular/common/locales/ja';
import { ApplicationConfig, LOCALE_ID, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { changei18n } from '@infragistics/igniteui-angular/core';
import { IgxResourceStringsJA } from 'igniteui-angular-i18n';

import { routes } from './app.routes';
import { provideAnimations } from '@angular/platform-browser/animations';

// Angular で ja ロケールの登録
registerLocaleData(localeJa);
// Ignite UI for Angular のリソース文字列を日本語にする
changei18n(IgxResourceStringsJA);

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideAnimations(),
    // LOCALE_ID のセット
    { provide: LOCALE_ID, useValue: 'ja-JP' },
  ],
};

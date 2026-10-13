import { makeI18n } from '@datatug/site-kit/i18n';
import { localeHref, LOCALES } from './locale';

const familyI18n = makeI18n([...LOCALES]);

/** Shared language labels with DataTug.io's route convention: `/` is English home, interiors live at `/en/...`. */
export const i18n = { ...familyI18n, localeHref };

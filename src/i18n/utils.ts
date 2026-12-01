import { ui, languages, defaultLang, type Lang, type UIKey } from './ui';

/** Non-default languages, used to generate the /en/... and /es/... pages. */
export const prefixedLangs = (Object.keys(languages) as Lang[]).filter((l) => l !== defaultLang);

function isLang(value: string | undefined): value is Lang {
  return !!value && value in languages;
}

/** Portuguese lives at "/", the others at "/en/...", "/es/...". */
export function getLangFromUrl(url: URL): Lang {
  const [, first] = url.pathname.split('/');
  return isLang(first) ? first : defaultLang;
}

export function useTranslations(lang: Lang) {
  return (key: UIKey, vars: Record<string, string | number> = {}) =>
    ui[lang][key].replace(/\{(\w+)\}/g, (_, name) => String(vars[name] ?? `{${name}}`));
}

/** "/unidades/x" -> "/en/unidades/x" (unchanged for the default language). */
export function localizePath(path: string, lang: Lang): string {
  return lang === defaultLang ? path : `/${lang}${path}`;
}

/** "/en/unidades/x" -> "/unidades/x" */
export function stripLang(pathname: string): string {
  const [, first, ...rest] = pathname.split('/');
  return isLang(first) && first !== defaultLang ? `/${rest.join('/')}` : pathname;
}

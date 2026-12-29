import { useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import type { Locale } from '@/types/portfolio';

export interface PageMetaInput {
  title?: string;
  description?: string;
  ogImage?: string;
  locale?: Locale;
}

export function upsertMetaTag(
  attribute: 'name' | 'property',
  key: string,
  value: string,
): void {
  if (typeof document === 'undefined') return;
  let element = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`,
  );
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', value);
}

export function applyDocumentMeta(meta: {
  title: string;
  description: string;
  ogImage: string;
  locale: Locale;
}): void {
  if (typeof document === 'undefined') return;
  document.title = meta.title;
  document.documentElement.lang = meta.locale === 'en' ? 'en' : 'pt-BR';

  upsertMetaTag('name', 'description', meta.description);
  upsertMetaTag('property', 'og:title', meta.title);
  upsertMetaTag('property', 'og:description', meta.description);
  upsertMetaTag('property', 'og:image', meta.ogImage);
  upsertMetaTag('property', 'og:locale', meta.locale === 'en' ? 'en_US' : 'pt_BR');
  upsertMetaTag('name', 'twitter:title', meta.title);
  upsertMetaTag('name', 'twitter:description', meta.description);
  upsertMetaTag('name', 'twitter:image', meta.ogImage);
}

/**
 * Dynamically synchronizes document.title, description, Open Graph / Twitter
 * metadata, and <html lang> whenever the active route or locale changes.
 *
 * Supports both positional `(title, description, ogImage?)` and object `{ title, description, ogImage, locale }` signatures.
 */
export function usePageMeta(input?: PageMetaInput): void;
export function usePageMeta(
  title?: string,
  description?: string,
  ogImage?: string,
): void;
export function usePageMeta(
  titleOrInput?: string | PageMetaInput,
  description?: string,
  ogImage?: string,
): void {
  const { content, locale: contextLocale } = useApp();

  const isObjectInput =
    typeof titleOrInput === 'object' && titleOrInput !== null;

  const resolvedLocale = isObjectInput
    ? (titleOrInput.locale ?? contextLocale)
    : contextLocale;
  const resolvedTitle = isObjectInput
    ? (titleOrInput.title ?? content.meta.title)
    : (titleOrInput ?? content.meta.title);
  const resolvedDescription = isObjectInput
    ? (titleOrInput.description ?? content.meta.description)
    : (description ?? content.meta.description);
  const resolvedOgImage = isObjectInput
    ? (titleOrInput.ogImage ?? content.meta.ogImage)
    : (ogImage ?? content.meta.ogImage);

  useEffect(() => {
    applyDocumentMeta({
      title: resolvedTitle,
      description: resolvedDescription,
      ogImage: resolvedOgImage,
      locale: resolvedLocale,
    });
  }, [resolvedTitle, resolvedDescription, resolvedOgImage, resolvedLocale]);
}

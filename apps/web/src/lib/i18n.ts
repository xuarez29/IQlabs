import messages from '@shared/i18n/messages.es.json';

export type MessageKey = keyof typeof messages;

export function t(key: MessageKey): string {
  return messages[key];
}

export const disclaimerVersion = '2024.03-es';

/** Translator for app-screen copy. Defaults to identity (English). */
export type Translate = (s: string) => string;

export type ScreenProps = { t?: Translate };

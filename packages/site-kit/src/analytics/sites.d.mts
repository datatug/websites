export const MEASUREMENT_IDS: { readonly app: string; readonly io: string; readonly ai: string | null };
export function analyticsCsp(measurementId: string | null | undefined): { script: string[]; connect: string[]; img: string[] };
export function keepConsentScriptExternal(path: string): boolean | undefined;

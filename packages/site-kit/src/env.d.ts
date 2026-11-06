/// <reference types="astro/client" />

declare module '*.woff?inline' {
  const src: string;
  export default src;
}

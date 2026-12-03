// metro.config.js imports a Markdown file as its text.
declare module '*.md' {
  const text: string;
  export default text;
}

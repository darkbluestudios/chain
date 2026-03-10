/**
 * Interface for a jupyter mime type export
 * 
 * @see https://docs.deno.com/runtime/reference/cli/jupyter/#rich-content-output
 */
export interface JupyterRichContent {
    'text/plain'?: string | unknown,
    'text/html'?: string | unknown,
    'text/markdown'?: string | unknown
}

/** Display context provided by Jupyter (e.g. global $$ or context) for rendering HTML etc. */
export interface JupyterDisplayContext {
  html: (htmlText: string) => void;
}

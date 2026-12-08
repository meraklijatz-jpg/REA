import { analyzeJavaScriptSemantics } from "../../src/domain/javascript/javascriptSemanticAnalysis.js";

/**
 * The socket and TLS acquisitions a body performs, recovered from inert syntax.
 * Each caller supplies the parameter list its case needs, because the recovery
 * depends on which names the enclosing function declares.
 */
export const acquisitionsFor = (
  body: string,
  parameters = "",
): { readonly kind: string; readonly method: string | undefined }[] => {
  return analyzeJavaScriptSemantics(
    `import net from "node:net";\nimport tls from "node:tls";\nfunction g(${parameters}) { ${body}; }`,
  )
    .resourceOperations.filter(({ kind }) => kind === "acquire")
    .map(({ kind, method }) => ({ kind, method }));
};

import { fileURLToPath, pathToFileURL } from "node:url";
import { resolve as resolvePath } from "node:path";

const root = fileURLToPath(new URL(".", import.meta.url));

export async function resolve(specifier, context, nextResolve) {
  if (specifier.startsWith("@/")) {
    const filePath = resolvePath(root, specifier.slice(2));
    return nextResolve(pathToFileURL(filePath).href, context);
  }

  return nextResolve(specifier, context);
}

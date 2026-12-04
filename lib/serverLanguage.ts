import { cookies, headers } from "next/headers";
import { browserLanguage, readLanguage } from "./language";

export async function getLanguage() {
  const [cookieStore, requestHeaders] = await Promise.all([cookies(), headers()]);
  return readLanguage(requestHeaders.get("x-mekka-language"))
    ?? readLanguage(cookieStore.get("mekka-language")?.value)
    ?? browserLanguage(requestHeaders.get("accept-language"));
}

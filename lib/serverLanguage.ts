import { cookies } from "next/headers";
import { readLanguage } from "./language";

export async function getLanguage() {
  return readLanguage((await cookies()).get("mekka-language")?.value);
}

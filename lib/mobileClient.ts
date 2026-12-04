const mobileAgent = /android|iphone|ipod|ipad|mobile|tablet|iemobile|opera mini|silk|blackberry|webos/i;

export function isMobileClient(headers: Pick<Headers, "get">) {
  return headers.get("sec-ch-ua-mobile") === "?1" || mobileAgent.test(headers.get("user-agent") ?? "");
}

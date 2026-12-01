import { isIP } from "node:net";

export function loadTrustedProxyAddresses(
  env: NodeJS.ProcessEnv = process.env,
): string[] {
  const rawAddresses = env.TRUSTED_PROXIES?.trim();
  if (!rawAddresses) {
    return [];
  }

  const addresses = rawAddresses.split(",").map((address) => address.trim());
  if (addresses.some((address) => isIP(address) === 0)) {
    throw new Error(
      "TRUSTED_PROXIES doit contenir uniquement des adresses IPv4 ou IPv6 valides, séparées par des virgules.",
    );
  }

  return [...new Set(addresses)];
}

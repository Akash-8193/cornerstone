export type BannerVariant = "about" | "properties" | "services" | "contact" | "default";

export function resolveBannerVariant(title: string, breadcrumb?: string): BannerVariant {
  const value = `${title} ${breadcrumb ?? ""}`.toLowerCase();

  if (value.includes("about")) return "about";
  if (value.includes("property")) return "properties";
  if (value.includes("contact")) return "contact";
  if (
    value.includes("investment") ||
    value.includes("leasing") ||
    value.includes("due diligence") ||
    value.includes("fund support") ||
    value.includes("advisory")
  ) {
    return "services";
  }

  return "default";
}

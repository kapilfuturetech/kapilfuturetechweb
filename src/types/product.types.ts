export type ProductDetails = {
  overview?: string;
  specifications?: ReadonlyArray<readonly [string, string]>;
  capabilities?: ReadonlyArray<readonly [string, string]>;
  platforms?: readonly string[];
  firmware?: readonly string[];
  applications?: readonly string[];
  includedItems?: readonly string[];
  source?: string;
  download?: string;
};

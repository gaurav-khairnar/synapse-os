/** Returns the class name registered for a component variant. */
export function createVariantClassName<Variant extends string>(
  variant: Variant,
  variantClassNames: Record<Variant, string>,
) {
  return variantClassNames[variant];
}

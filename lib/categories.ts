export const categoryLabels: Record<string, string> = {
  clothes: "ملابس",
  accessories: "إكسسوارات",
};

export function categoryLabel(slug: string) {
  return categoryLabels[slug] ?? slug;
}

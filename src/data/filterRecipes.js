// Pure function: same input, same output, and it never changes the original list.
export const SORTS = {
  rating: { label: 'Highest rated', compare: (a, b) => b.rating - a.rating },
  time: { label: 'Quickest to cook', compare: (a, b) => a.cookMinutes - b.cookMinutes },
  calories: { label: 'Fewest calories', compare: (a, b) => a.nutrition.calories - b.nutrition.calories },
};

export default function filterRecipes(recipes, { query, category, tags, maxTime, sort }) {
  const words = query.trim().toLowerCase();

  return recipes
    .filter((r) => {
      const text = [r.title, r.description, ...r.ingredients, ...r.tags].join(' ').toLowerCase();
      return (
        (!words || text.includes(words)) &&
        (!category || r.category === category) &&
        tags.every((tag) => r.tags.includes(tag)) && // every chosen tag must apply
        (maxTime === null || r.cookMinutes <= maxTime)
      );
    })
    .sort((SORTS[sort] || SORTS.rating).compare);
}

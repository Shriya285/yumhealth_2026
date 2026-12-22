// Same category is worth 2 points, each shared tag 1. Highest score first, rating breaks ties.
export default function relatedRecipes(current, all, limit = 3) {
  const score = (r) =>
    (r.category === current.category ? 2 : 0) + r.tags.filter((t) => current.tags.includes(t)).length;

  return all
    .filter((r) => r.id !== current.id)
    .sort((a, b) => score(b) - score(a) || b.rating - a.rating)
    .slice(0, limit);
}

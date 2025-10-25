import { recipes } from "./data";
const Recipe = ({
  name,
  ingredients,
}: {
  name: string;
  ingredients: string[];
}) => {
  return (
    <article>
      <h2>{name}</h2>
      <ul>
        {ingredients.map((ingredient) => (
          <li key={ingredient}>{ingredient}</li>
        ))}
      </ul>
    </article>
  );
};
const RecipesList = () => {
  return (
    <section>
      <h1>Recipes</h1>
      {recipes.map((recipe) => (
        <Recipe
          key={recipe.id}
          name={recipe.name}
          ingredients={recipe.ingredients}
        />
      ))}
    </section>
  );
};

export default RecipesList;

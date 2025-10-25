import { getImageUrl } from "../../typeScriptFiles/Utils";
import people from "./data";
const ListFilter = () => {
  const chemist = people.filter((person) => person.profession === "chemist");
  const nonChemist = people.filter((person) => person.profession !== "chemist");
  return (
    <article>
      <h1>Scientists</h1>
      <h2>Chemists</h2>
      <ul>
        {chemist.map((person) => (
          <li key={person.id}>
            <img src={getImageUrl(person.imageId, "s")} alt={person.name} />
            <p>
              <b>{person.name}:</b>
              {" " + person.profession + " "}
              known for {person.accomplishment}
            </p>
          </li>
        ))}
      </ul>
      <h2>Non-Chemists</h2>
      <ul>
        {nonChemist.map((person) => (
          <li key={person.id}>
            <img src={getImageUrl(person.imageId, "s")} alt={person.name} />
            <p>
              <b>{person.name}:</b>
              {" " + person.profession + " "}
              known for {person.accomplishment}
            </p>
          </li>
        ))}
      </ul>
    </article>
  );
};

export default ListFilter;

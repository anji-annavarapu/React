/*
This Gallery component contains some very similar markup for two profiles. 
Extract a Profile component out of it to reduce the duplication. 
You’ll need to choose what props to pass to it.
*/
import { getImageUrl } from "../typeScriptFiles/Utils";
type ProfileProps = {
  name: string;
  imageId: string;
  profession: string;
  awards: string[];
  discovered: string;
};
export const Gallery = ({
  name,
  imageId,
  profession,
  awards,
  discovered,
}: ProfileProps) => {
  return (
    <div>
      <h1>Notable Scientists</h1>
      <section className="profile">
        <h2>{name}</h2>
        <img
          className="avatar"
          src={getImageUrl(imageId, "m")}
          alt="Maria Skłodowska-Curie"
          width={70}
          height={70}
        />
        <ul>
          <li>
            <b>Profession: </b>
            {profession}
          </li>
          <li>
            <b>Awards: {awards.length}</b>
            {awards.join(", ")}
          </li>
          <li>
            <b>Discovered: </b>
            {discovered}
          </li>
        </ul>
      </section>
    </div>
  );
};

export default Gallery;

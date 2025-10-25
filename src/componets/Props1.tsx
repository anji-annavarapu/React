/*
Change the Avatar component to request the closest image size based on the size prop.
 Specifically, if the size is less than 90, pass 's' (“small”) rather than 'b' (“big”) to the getImageUrl function. 
 Verify that your changes work by rendering avatars with different values of the size prop and opening images in a new tab.
*/

import { getImageUrl } from "../typeScriptFiles/Utils";
//type AvatharProps = { isPicked: boolean };
type person = {
  name: string;
  imageID: string;
  size: number;
};

const Avathar = ({ name, imageID, size }: person) => {
  const src: string =
    size > 90 ? getImageUrl(imageID, "b") : getImageUrl(imageID, "s");
  return (
    <img
      className="avatar"
      src={src}
      alt={name}
      width={size}
      height={size}
    ></img>
  );
};
const Props1 = () => {
  return (
    <div className="card">
      <Avathar name="Lin Lanying" imageID="1bX5QH6" size={50} />
      <Avathar name="Aklilu Lemma" imageID="OKS67lh" size={70} />
      <Avathar name="Lin Lanying" imageID="1bX5QH6" size={100} />
    </div>
  );
};

export default Props1;

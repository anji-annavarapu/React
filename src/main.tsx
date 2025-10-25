import { createRoot } from "react-dom/client";
import ChildrenProp from "./componets/ChildrenProp";
import { StrictMode } from "react";
import TernaryOpRender from "./componets/TernaryOpRender";
import ListFilter from "./componets/RenderingList/ListFilter";
import RecipesList from "./componets/RenderingList/RecipesList";
import Poem from "./componets/RenderingList/Poem";
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/* <Gallery
      imageId="szV5sdG"
      name="Maria Skłodowska-Curie"
      profession="physicist and chemist"
      discovered="polonium (chemical element)"
      awards={[
        "Nobel Prize in Physics",
        "Nobel Prize in Chemistry",
        "Davy Medal",
        "Matteucci Medal",
      ]}
    />
    <Gallery
      imageId="YfeOqp2"
      name="Katsuko Saruhashi"
      profession="geochemist"
      discovered="a method for measuring carbon dioxide in seawater"
      awards={["Miyake Prize for geochemistry", "Tanaka Prize"]}
    /> */}

    <ChildrenProp />
    <TernaryOpRender />
    <ListFilter />
    <RecipesList />
    <Poem />
  </StrictMode>
);

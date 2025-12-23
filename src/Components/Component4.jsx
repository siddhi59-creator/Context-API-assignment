import { useContext } from "react";
import Component5 from "./Component5";
import { DataContext } from "./DataContext";

const Component4 = () => {
  const { c, d } = useContext(DataContext);

  return (
    <>
      <h3>Component 4</h3>
      <h4>c: {c}</h4>
      <h4>d: {d}</h4>
      <Component5 />
    </>
  );
};

export default Component4;

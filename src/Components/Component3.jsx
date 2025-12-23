import { useContext } from "react";
import Component4 from "/Component4";
import { DataContext } from "./DataContext";

const Component3 = () => {
  const { a, b } = useContext(DataContext);

  return (
    <>
      <h3>Component 3</h3>
      <h4>a: {a}</h4>
      <h4>b: {b}</h4>
      <Component4 />
    </>
  );
};

export default Component3;

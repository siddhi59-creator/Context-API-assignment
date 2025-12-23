import { useContext } from "react";
import Component6 from "./Component6";
import { DataContext } from "./DataContext";

const Component5 = () => {
  const { f } = useContext(DataContext);

  return (
    <>
      <h3>Component 5</h3>
      <h4>f: {f}</h4>
      <Component6 />
    </>
  );
};

export default Component5;

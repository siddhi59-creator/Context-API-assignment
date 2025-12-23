import { useContext } from "react";
import { DataContext } from "./DataContext";

const Component6 = () => {
  const { e } = useContext(DataContext);

  return (
    <>
      <h3>Component 6</h3>
      <h4>e: {e}</h4>
    </>
  );
};

export default Component6;

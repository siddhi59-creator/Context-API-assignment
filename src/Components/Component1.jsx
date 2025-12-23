import Component2 from "./Component2";
import { AppContext } from "./context/AppContext";

function Component1() {
  const data = {
    a: "Value A",
    b: "Value B",
    c: "Value C",
    d: "Value D",
    e: "Value E",
    f: "Value F",
  };

  return (
    <AppContext.Provider value={data}>
      <h2>Component 1</h2>
      <Component2 />
    </AppContext.Provider>
  );
}

export default Component1;

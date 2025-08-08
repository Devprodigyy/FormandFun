import Home from "./component/Home";
import "lenis/dist/lenis.css";
import Lenis from "lenis";

const App = () => {
  const lenis = new Lenis({
    autoRaf: true,
    lerp: 0.01,
  });

  lenis.on("scroll", (e) => {
    console.log(e);
  });

  return (
    <>
      <Home />
    </>
  );
};

export default App;

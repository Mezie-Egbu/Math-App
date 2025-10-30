import Solve from "./Components/Solve";
import Nav from "./Components/Nav";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrollTrigger);

function App() {
  return (
    <>
      <Nav />
      <Solve />
    </>
  );
}

export default App;

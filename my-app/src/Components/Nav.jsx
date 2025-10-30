import { useGSAP } from "@gsap/react";
import gsap from "gsap";

export default function Nav() {
  useGSAP(() => {
    const navAnime = gsap.timeline({
      scrollTrigger: {
        trigger: "nav",
        start: "bottom top",
        scrub: true,
      },
    });
    navAnime.fromTo(
      "nav",
      {
        backgroundColor: "transparent",
      },
      {
        backgroundColor: "#0000000050",
        backdropFilter: "blur(10px)",
        duration: 1,
        ease: "power1.inOut",
      }
    );
  }, []);
  return (
    <nav className=" text-center sticky top-0 z-10">
      <h1 className="text-4xl font-mono font-bold p-3">MATH TIME</h1>
      <p className="p-2">Solve Any Simultaneuos Equation Graphically</p>
    </nav>
  );
}

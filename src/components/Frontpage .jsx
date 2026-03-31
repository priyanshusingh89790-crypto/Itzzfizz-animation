 import gsap from "gsap";
 import { ScrollTrigger } from "gsap/ScrollTrigger";
 import { useEffect } from "react";
 
 const Frontpage = () => {
 useEffect(() => {
  gsap.registerPlugin(ScrollTrigger);

  gsap.to(".car", {
    x: window.innerWidth,
    ease: "none",
    scrollTrigger: {
      trigger: ".container",
      start: "top top",
      end: "+=1000",
      scrub: true,
      markers: true, // 👈 DEBUG (very important)
    },
  });

}, []);
    return(
 <div className="bg-neutral-900 h-screen flex items-center justify-center">

  <div className="container relative w-full h-[25vh] overflow-hidden">

    {/* Yellow Track */}
    <div className="bg-yellow-500 h-full w-full absolute left-0 top-0"></div>

    {/* Text */}
    <h1 className="text-7xl text-neutral-500 font-bold absolute left-20 top-1/2 -translate-y-1/2 z-10">
      WELCOME ITZFIZZ
    </h1>

    {/* Car */}
    <img
      src="/car.png"
      className="car w-72 absolute left-0 bottom-0 z-20"
      alt="car"
    />

  </div>

  {/* SCROLL SPACE */}
  <div className="h-[200vh]"></div>

</div>

    )
 }
 export default Frontpage;
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect } from "react";

const Frontpage = () => {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const car = document.getElementById("car");
    const trail = document.getElementById("trail");

    if (!car || !trail) {
      console.log("missing elements");
      return;
    }

    const carWidth = 300;
    const endX = window.innerWidth - carWidth;

    // 🔥 IMPORTANT: create timeline instead of direct gsap.to
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: document.body, // ✅ FORCE scroll detection
        start: "top top",
        end: "bottom bottom",
        scrub: 1,
      },
    });

    tl.to(car, {
      x: endX,
      ease: "none",
      onUpdate: function () {
        const carX = gsap.getProperty(car, "x") + carWidth / 2;

        gsap.set(trail, { width: carX });

        const letters = document.querySelectorAll(".value-letter");

        letters.forEach((letter, i) => {
          const letterX = letter.offsetLeft;
          letter.style.opacity = carX >= letterX ? 1 : 0;
        });

        // ✅ CARDS LOGIC
        const progress = carX / endX;

        const card1 = document.getElementById("card1");
        const card2 = document.getElementById("card2");
        const card3 = document.getElementById("card3");
        const card4 = document.getElementById("card4");

        if (card1) card1.style.opacity = progress >= 0.3 ? 1 : 0;
        if (card2) card2.style.opacity = progress >= 0.5 ? 1 : 0;
        if (card3) card3.style.opacity = progress >= 0.6 ? 1 : 0;
        if (card4) card4.style.opacity = progress >= 0.7 ? 1 : 0;
      },
    });

    ScrollTrigger.refresh();
  }, []);
  return (
    <div className="h-[200vh] relative bg-[#121212]">
      <div className="sticky top-0 h-screen flex items-center justify-center bg-black">
        <div
          id="card1"
          className="absolute top-[10%] left-[50%] opacity-0 transition bg-amber-400 p-8 rounded-lg"
        >
          <h1 className="text-6xl font-bold text-gray-800">58%</h1>
          <h2 className="text-2xl font-medium text-gray-800">increase in sales</h2>
        </div>
        <div
          id="card2"
          className="absolute top-[10%] left-[70%] opacity-0 transition bg-green-400 p-8 rounded-lg"
        >
          <h1 className="text-6xl font-bold text-gray-800">27%</h1>
          <h2 className="text-2xl font-medium text-gray-800">increase in website traffic</h2>
        </div>
        <div className="w-screen h-[250px] bg-neutral-500 relative overflow-hidden">
          {/* TEXT */}
          <div className="absolute left-[5%] top-[20%] text-[4rem] flex gap-[4px] z-10">
            {"WELCOME ITZFIZZ".split("").map((l, i) => (
              <span
                key={i}
                className={`value-letter opacity-0 text-9xl tracking-wide font-bold text-zinc-300 ${l === " " ? "mr-8" : ""}`}
              >
                {l}
              </span>
            ))}
          </div>

          {/* TRAIL */}
          <div
            id="trail"
            className="absolute left-0 top-0 h-[250px] w-0 bg-red-950"
          ></div>

          {/* CAR */}
          <img
            id="car"
            src="/car.png"
            className="absolute top-5 h-[200px] z-20 rotate-180"
          />
        </div>
        <div
          id="card3"
          className="absolute bottom-[10%] left-[40%] opacity-0 bg-red-500 p-8 rounded-lg"
        >
          <h1 className="text-6xl font-bold text-gray-800">23%</h1>
          <h2 className="text-2xl font-medium text-gray-800">Decreased in customer phone calls</h2>
        </div>
        <div
          id="card4"
          className="absolute bottom-[10%] left-[70%] opacity-0 transition bg-blue-400 p-8 rounded-lg"
        >
          <h1 className="text-6xl font-bold text-gray-800">89%</h1>
          <h2 className="text-2xl font-medium text-gray-800">Decreased in website traffic</h2>
        </div>
      </div>
    </div>
  );
};
export default Frontpage;

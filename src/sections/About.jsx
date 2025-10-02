import { useRef } from "react";
import AnimatedHeaderSection from "../components/AnimatedHeaderSection";
import { AnimatedTextLines } from "../components/AnimatedTextLines";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const About = () => {
  // Short, client-friendly intro
  const text = `I create interactive, responsive websites that engage users and elevate brands.`;

  // Condensed About description
  const aboutText = `Hi, I’m Sufiyan Khan, a Frontend Developer & Software Engineer.
I build dynamic websites using React, Tailwind CSS, and GSAP.
⚡ Delivered projects like K72 Creatives, Go3D, and MotionRefokus with smooth animations and optimized layouts.
🎨 Crafting clean UI/UX designs for seamless user experiences.
💻 Exploring Full-Stack development – Node.js, Express.js, MongoDB
🔗 Leveraging AI to deliver interactive web solutions`;

  const imgRef = useRef(null);

  useGSAP(() => {
    gsap.to("#about", {
      scale: 0.95,
      scrollTrigger: {
        trigger: "#about",
        start: "bottom 80%",
        end: "bottom 20%",
        scrub: true,
        markers: false,
      },
      ease: "power1.inOut",
    });

    gsap.set(imgRef.current, {
      clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0% 100%)",
    });
    gsap.to(imgRef.current, {
      clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
      duration: 2,
      ease: "power4.out",
      scrollTrigger: { trigger: imgRef.current },
    });
  });

  return (
    <section id="about" className="min-h-screen bg-black rounded-b-4xl">
      <AnimatedHeaderSection
        subTitle={"Code with purpose, Built to scale"}
        title={"About"}
        text={text}
        textColor={"text-white"}
        withScrollTrigger={true}
      />

      <div className="flex flex-col items-center justify-between gap-16 px-10 pb-16 text-xl font-light tracking-wide lg:flex-row md:text-2xl lg:text-3xl text-white/60">
        {/* Profile Image */}
        <img
          ref={imgRef}
          src="images/main.jpg"
          alt="Sufiyan Khan"
          className="w-md rounded-3xl"
        />

        {/* Animated text lines */}
        <AnimatedTextLines text={aboutText} className={"w-full"} />
      </div>
    </section>
  );
};

export default About;

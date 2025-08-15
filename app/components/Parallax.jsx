"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { ScrollToPlugin } from "gsap/dist/ScrollToPlugin";
import Image from "next/image";
import Link from "next/link";

gsap.config({
  force3D: true, // Forces 3D transforms for hardware acceleration
  autoSleep: 60, // Time in seconds before GSAP sleeps inactive timelines
  nullTargetWarn: false, // Disables warnings about null targets
});

function Parallax() {
  const [background, setBackground] = useState(0);
  const [textColor, setTextColor] = useState("");
  const [loading, setLoading] = useState(true);

  const [isMuted, setIsMuted] = useState(true); // Add this state

  const contentRef = useRef(null);

  const parallaxRef = useRef(null);
  const mountain3 = useRef(null);
  const mountain2 = useRef(null);
  const mountain1 = useRef(null);
  const cloudsBottom = useRef(null);
  const cloudsLeft = useRef(null);
  const cloudsRight = useRef(null);
  // const stars = useRef(null);
  const sun = useRef(null);
  // const copy = useRef(null);
  // const btn = useRef(null);
  const mainText = useRef(null);
  const tlRef = useRef(null);
  const audioRef = useRef(null);
  const character2ref = useRef(null);
  const bg2UpRef = useRef(null);
  const bg2BottomRef = useRef(null);
  const bg2LeftRef = useRef(null);
  const bg2RightRef = useRef(null);
  const [endAnimation, setEndAnimation] = useState(false);

  const backgroundDivRef = useRef(null);

  const backgroundRef = useRef(0);
  const textColorRef = useRef("");

  const cloudAnimations = useRef([]);

  // const updateAnimationState = useCallback((progress) => {
  //   gsap.ticker.frame >= 0 && requestAnimationFrame(() => {
  //     setBackground(Math.ceil(progress * 100));
  //     setTextColor(progress > 0.4 ? "text-black" : "");
  //   });
  // }, []);

  // const updateAnimationState = useCallback((progress) => {
  //   // requestAnimationFrame(() => {
  //   //   // setBackground(Math.ceil(progress * 100));
  //   //   // setTextColor(progress > 0.4 ? "text-black" : "");

  //   //   if (progress >= 1) {
  //   //     setEndAnimation(true);
  //   //   } else {
  //   //     setEndAnimation(false);
  //   //   }
  //   // });

  //   // backgroundRef.current = Math.ceil(progress * 100);
  //   // textColorRef.current = (progress > 0.4) ? "text-black" : "";

  //   backgroundRef.current = Math.ceil(progress * 100);
  //   textColorRef.current = progress > 0.4 ? "text-black" : "";

  //   // Only update state when necessary (for example every 10% or on animation complete)
  //   if (progress >= 1) {
  //     setTextColor("text-black");
  //     setEndAnimation(true);
  //   } else if (progress <= 0.1) {
  //     setTextColor("");
  //     setEndAnimation(false);
  //   }
  // }, []);

  const updateAnimationState = useCallback((progress) => {
    const percentage = progress * 100;

    if (percentage > 40 && textColorRef.current !== "text-black") {
      setTextColor("text-black");
      textColorRef.current = "text-black";
    } else if (percentage <= 40 && textColorRef.current !== "") {
      setTextColor("");
      textColorRef.current = "";
    }

    if (progress >= 1) {
      setEndAnimation(true);
    } else {
      setEndAnimation(false);
    }
  }, []);

  useEffect(() => {
    if (loading) return;

    document.body.classList.add("disable-scroll");
    gsap.registerPlugin(ScrollTrigger);

    let ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: {
          duration: 1,
          immediateRender: false,
          force3D: true,
          lazy: true,
          autokill: true,
        },
        paused: true,
        onUpdate: () => {
          const progress = tl.progress();
          // console.log(progress);
          // requestAnimationFrame(() => {
          //   updateAnimationState(progress);
          // });
          updateAnimationState(progress);

          if (backgroundDivRef.current) {
            backgroundDivRef.current.style.background = `linear-gradient(#fff, #fff ${Math.ceil(
              progress * 100
            )}%, #FF6C26, #FF6C26)`;
            backgroundDivRef.current.style.opacity = `${progress}`;
          }
        },
        smoothChildTiming: true,
      });

      // Optimized animations - using faster properties where possible
      tl.to(mountain3.current, { y: "+=100", opacity: 0, duration: 1 }, 0)
        // .to(
        //   mountain2.current,
        //   { y: "-=50", opacity: 0, autoAlpha: 0, force3D: true },
        //   0
        // )
        // .to(
        //   mountain1.current,
        //   { y: "+=80", opacity: 0, autoAlpha: 0, force3D: true },
        //   0
        // )
        .to(cloudsBottom.current, { opacity: 0 }, 0)
        .to(cloudsLeft.current, { opacity: 0 }, 0)
        .to(cloudsRight.current, { opacity: 0 }, 0)
        .to(sun.current, { y: "-=400", duration: 2 }, 0)
        //  .to(copy.current, { y: "-250%", opacity: 1 }, 0)
        .to(
          character2ref.current,
          {
            y: "+=100",
            opacity: 1,
          },
          1.5
        )
        // .to(sun.current, {})
        .to(mountain2.current, { y: "-=50", opacity: 0, force3D: true }, 0)
        .to(mountain1.current, { y: "-=80", opacity: 0, force3D: true }, 0);
      // .to(
      //   bg2UpRef.current,
      //   { opacity: 1, duration: 1, ease: "power1.in", delay: 0.5 },
      //   0.5
      // );
      // .to(
      //   bg2BottomRef.current,
      //   { opacity: 1, y: "-500", duration: 1, ease: "power2.out" },
      //   1.5
      // )
      // .to(
      //   bg2LeftRef.current,
      //   { opacity: 1, x: "+1000", duration: 1, ease: "power2.out" },
      //   1.5
      // )
      // .to(
      //   bg2RightRef.current,
      //   { opacity: 1, x: "-1000", duration: 1, ease: "power2.out" },
      //   1.5
      // );

      tl.timeScale(4);
      tlRef.current = tl;
    });

    return () => {
      ctx.revert();
      document.body.classList.remove("disable-scroll");
    };
  }, [loading, updateAnimationState]);

  useEffect(() => {
    if (loading) return;

    if (mainText.current) {
      const elements = mainText.current.querySelectorAll("p, h1, button");

      const tl = gsap.timeline({
        defaults: { ease: "power2.out", duration: 0.8 },
      });

      elements.forEach((el, index) => {
        tl.from(
          el,
          {
            opacity: 0,
            y: 30,
            delay: index === 0 ? 0.5 : 0, // delay only before the first element
          },
          index * 0.2
        ); // stagger by 0.2 seconds
      });
    }
  }, [loading]);

  // useEffect(() => {
  //   const cloudAnimation = (ref) =>
  //     gsap.to(ref.current, {
  //       xPercent: -300,
  //       duration: 30,
  //       repeat: -1,
  //       ease: "linear",
  //     });

  //   cloudAnimation(cloudsLeft);
  //   cloudAnimation(cloudsBottom);
  //   cloudAnimation(cloudsRight);
  // }, []);

  // useEffect(() => {
  //   gsap.registerPlugin(ScrollTrigger);

  //   const cloudAnimations = [];

  //   const createCloudAnimation = (ref) => {
  //     const animation = gsap.to(ref.current, {
  //       xPercent: -300,
  //       duration: 30,
  //       repeat: -1,
  //       ease: "linear",
  //       paused: true, // Start paused
  //     });

  //     ScrollTrigger.create({
  //       trigger: ref.current,
  //       start: "top bottom",   // When top of cloud hits bottom of viewport
  //       end: "bottom top",     // Until bottom of cloud hits top of viewport
  //       onEnter: () => animation.play(),
  //       onEnterBack: () => animation.play(),
  //       onLeave: () => animation.pause(),
  //       onLeaveBack: () => animation.pause(),
  //     });

  //     cloudAnimations.push(animation);
  //   };

  //   createCloudAnimation(cloudsLeft);
  //   createCloudAnimation(cloudsBottom);
  //   createCloudAnimation(cloudsRight);

  //   return () => {
  //     cloudAnimations.forEach(anim => anim.kill());
  //     ScrollTrigger.getAll().forEach(trigger => trigger.kill());
  //   };
  // }, []);

  useEffect(() => {
    if (loading) return;

    gsap.registerPlugin(ScrollTrigger);

    cloudAnimations.current = []; // Reset in case of reruns

    const createCloudAnimation = (ref) => {
      const animation = gsap.to(ref.current, {
        xPercent: -690,
        duration: 45,
        repeat: -1,
        ease: "linear",
        paused: true, // Start paused
      });

      ScrollTrigger.create({
        trigger: ref.current,
        start: "top bottom",
        end: "bottom top",
        onEnter: () => animation.play(),
        onEnterBack: () => animation.play(),
        onLeave: () => animation.pause(),
        onLeaveBack: () => animation.pause(),
      });

      cloudAnimations.current.push(animation); // Save animation
    };

    createCloudAnimation(cloudsLeft);
    createCloudAnimation(cloudsBottom);
    createCloudAnimation(cloudsRight);

    return () => {
      cloudAnimations.current.forEach((anim) => anim.kill());
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [loading]);

  useEffect(() => {
    if (loading) return;

    cloudAnimations.current.forEach((animation) => {
      if (endAnimation) {
        animation.pause();
      } else {
        animation.play();
      }
    });
  }, [loading, endAnimation]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
      if (!isMuted) {
        audioRef.current.play(); // Play the audio when unmuted
      }
    }
  }, [isMuted]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000); // 5000 milliseconds = 5 seconds

    // Clean up the timer if the component unmounts before 5 seconds
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!loading && contentRef.current) {
      gsap.to(contentRef.current, {
        opacity: 1,
        duration: 2,
      });
    }
  }, [loading]);

  const handleHoverIn = useCallback(() => {
    if (tlRef.current) {
      gsap.killTweensOf(tlRef.current);
      tlRef.current.play();
    }
  }, []);

  const handleHoverOut = useCallback(() => {
    if (tlRef.current) {
      gsap.killTweensOf(tlRef.current);
      tlRef.current.timeScale(4).reverse();
    }
  }, []);

  const handleMuteToggle = () => {
    setIsMuted(!isMuted); // Toggle mute state
  };

  if (loading) {
    return <div className="w-[100vw] h-[100vh] bg-white"></div>;
  } else {
    return (
      <div ref={contentRef} style={{ opacity: 0 }} className="parallax-outer">
        <audio ref={audioRef} loop>
          <source src="/assets/bgAudio.mp3" type="audio/mp3" />
          Your browser does not support the audio element.
        </audio>

        <div
          ref={parallaxRef}
          style={{
            //   background: `linear-gradient(#0F2B9C, #673D7D ${background}%, #A74A67, #EDFC54 )`,
            background: `url("/assets/background/page1/mainbg.webp") no-repeat center center fixed`,
            backgroundSize: "cover",
          }}
          className="parallax"
        >
          {/* <div
          className="absolute top-0 left-0 w-full h-[110vh] z-[-5]"
          style={{
            background: `url("/assets/background/page1/mainbg.webp") no-repeat center center fixed`,
            backgroundSize: "cover",
          }}
        ></div> */}
          <Image
            ref={character2ref}
            className={`character2 ${
              textColorRef.current != "" ? "block" : "hidden"
            }`}
            width={800} // Set actual display dimensions
            height={800}
            // src={`${
            //   textColor != "" ? "/assets/Sword.webp" : "/assets/BowArrow.webp"
            // }`}
            src="/assets/char2updated.webp"
            alt="img-1"
            priority
            loading="eager"
          />
          <Image
            ref={mountain3}
            className={`mountain-3 ${
              textColorRef.current === "" ? "block" : "hidden"
            }`}
            width={800}
            height={800}
            src="/assets/swordcharacter.webp"
            alt="img-1"
            priority
            loading="eager"
          />
          {/* <video autoPlay muted loop className={`mountain-3 ${textColorRef.current === ""? "block": "hidden"} w-[10rem] h-auto `} >
          <source src="/assets/char1.mp4" type="video/mp4"/>
        </video> */}
          <Image
            ref={mountain2}
            className="mountain-2"
            src="/assets/background/page1/ground1.webp"
            width={2000}
            height={2000}
            alt="img-2"
            priority
          />
          <Image
            ref={mountain1}
            className="mountain-1"
            src="/assets/background/page1/ground2.webp"
            width={2000}
            height={2000}
            alt="img-3"
            priority
          />
          <Image
            ref={sun}
            className="sun"
            src="/assets/background/page1/sun.webp"
            width={500}
            height={500}
            alt="img-4"
            priority
          />
          <Image
            ref={cloudsBottom}
            className="clouds-bottom"
            src="/assets/clouds/cloud2.webp"
            width={500}
            height={500}
            alt="img-5"
            priority
          />
          <Image
            ref={cloudsLeft}
            className="clouds-left"
            src="/assets/clouds/cloud1.webp"
            width={500}
            height={500}
            alt="img-6"
            priority
          />
          <Image
            ref={cloudsRight}
            className="clouds-right"
            src="/assets/clouds/cloud2.webp"
            width={500}
            height={500}
            alt="img-7"
            priority
          />
          <div className="absolute top-10 right-4 z-[10] opacity-100 w-[10vw] flex justify-center items-center gap-[0.5rem]">
            <div className="w-[3vw] flex items-center justify-center">
              <Link href="https://x.com/WeAreAscendants" target="_blank">
                <Image
                  src="/assets/twitter.png"
                  alt="twitter"
                  width={500}
                  height={500}
                  className={`w-[2vw] cursor-pointer relative z-[10] ${
                    textColorRef.current != "" ? "invert" : ""
                  }`}
                  priority
                />
              </Link>
            </div>
            <div className="w-[4vw] flex items-center justify-center">
              <Link href="https://discord.gg/cNPdWZaVDw" target="_blank">
                <Image
                  src="/assets/discord.png"
                  alt="discord"
                  width={500}
                  height={500}
                  className={`w-[3vw] cursor-pointer relative z-[10] ${
                    textColorRef.current != "" ? "invert" : ""
                  }`}
                  priority
                />
              </Link>
            </div>
          </div>
          <div
            ref={mainText}
            className="relative z-10 top-[18%] 4xl:top-[10%] left-[7%] w-[42.5vw]"
          >
            <p
              className={`text-right font-oskarig2 ${
                textColorRef.current != "" ? textColorRef.current : "text-white"
              } text-[2.5rem] leading-0 3xl:leading-[15rem] 4xl:leading-[8rem] w-full 2xl:mb-[2rem] 4xl:mb-[0rem]`}
            >
              ARE YOU READY TO
            </p>
            <h1
              className={`font-badaboom text-[15vw] ${
                textColorRef.current != ""
                  ? textColorRef.current
                  : "text-[#FFF6C0]"
              } leading-[14rem] `}
            >
              ASCEND?
            </h1>
            <p
              className={`font-oskarig2 text-[1.5rem] 3xl:text-[2rem] ${
                textColorRef.current != "" ? textColorRef.current : "text-white"
              } leading-[2rem] 3xl:mt-[4rem]`}
            >
              After the shattering of the Auric Gem, chaos erupts across the
              surface and the depths below. Ancient powers stir, and four
              factions now fight for control of Aquarite - Earth's last hope for
              balance. In a world flooded and fractured, your choice will shape
              what rises from the ruins.
            </p>
            <button
              onMouseEnter={handleHoverIn}
              onMouseLeave={handleHoverOut}
              className={`${
                textColorRef.current != "" ? "bg-[#242424]" : "bg-[#FFEA23]"
              } rounded-bl-xl rounded-tr-xl ${
                textColorRef.current != "" ? "text-white" : "text-black"
              } w-[20rem] 3xl:w-[32rem] text-[2rem] 3xl:text-[3rem] p font-badaboom absolute bottom-[-20%] right-0 cursor-pointer`}
            >
              {textColorRef.current == ""
                ? "PLEDGE YOUR ALLEGIANCE"
                : "Coming Soon"}
            </button>
          </div>
          <div
            ref={backgroundDivRef}
            className="absolute top-0 left-0 w-full h-full z-[2] pointer-events-none"
          ></div>
          <div className="absolute bottom-14 right-8 z-[5] opacity-100 w-[5vw] flex justify-center items-center">
            <div className="w-full">
              <Image
                src="/assets/mute.webp"
                alt="mute"
                className={`w-[1.4vw] cursor-pointer`}
                onClick={handleMuteToggle}
                width={500}
                height={500}
                priority
              />
            </div>

            <div className="w-full">
              <Image
                src="/assets/soundon.webp"
                alt="mute"
                className={`w-[1.4vw] cursor-pointer `}
                onClick={handleMuteToggle}
                width={500}
                height={500}
                priority
              />
            </div>
          </div>
          <div className="absolute top-4 left-14 w-[5vw] z-[5]">
            <Image
              src="/assets/AscendantLogo.webp"
              alt="Logo"
              className={`${textColorRef.current != "" ? "invert-90" : ""}`}
              width={500}
              height={500}
              priority
            />
          </div>

          <Image
            ref={bg2UpRef}
            className={`new-image  absolute z-[2] top-[0%] w-[100vw] h-full ${
              endAnimation ? "opacity-100" : "opacity-0"
            }`}
            src="/assets/animelinesver5.gif" // Replace with your image path
            alt="New Image"
            width={2000}
            height={2000}
            priority
            unoptimized
          />

          {/* <Image
          ref={bg2UpRef}
          className="new-image absolute top-[-98%] z-[2] w-[100vw] h-auto"
          src="/assets/background/page2/up.webp" // Replace with your image path
          alt="New Image"
          width={500}
          height={500}
          priority
        />

        <Image
          ref={bg2BottomRef}
          className="new-image absolute bottom-[-100%] z-[2] w-[100vw] h-auto"
          src="/assets/background/page2/bottom.webp" // Replace with your image path
          alt="New Image"
          width={500}
          height={500}
          priority
        />
        <Image
          ref={bg2LeftRef}
          className="new-image absolute left-[-90%] top-[-20%] z-[2] w-auto h-[150vh]"
          src="/assets/background/page2/left.webp" // Replace with your image path
          alt="New Image"
          width={500}
          height={500}
          priority
        />
        <Image
          ref={bg2RightRef}
          className={`new-image ${
            textColor != "" ? "block" : "hidden"
          } absolute right-[-100%] top-0 z-[2] w-auto h-[100vh]`}
          src="/assets/background/page2/right.webp" // Replace with your image path
          alt="New Image"
          width={500}
          height={500}
          priority
        /> */}

          {/* <div ref={copy} className="copy">
          <h1>Journey</h1>
          <span ref={btn}>Discover more</span>
        </div> */}
        </div>
      </div>
    );
  }
}

export default Parallax;

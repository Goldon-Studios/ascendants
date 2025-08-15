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

function ParallaxMobile() {
  const [background, setBackground] = useState(0);
  const [textColor, setTextColor] = useState("");
  const [hasPlayed, setHasPlayed] = useState(false);

  const [isMuted, setIsMuted] = useState(true); // Add this state
  const [endAnimation, setEndAnimation] = useState(false);

  const [loading, setLoading] = useState(true);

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

  const backgroundDivRef = useRef(null);

  const backgroundRef = useRef(0);
  const textColorRef = useRef("");

  const cloudAnimations = useRef([]);
  const contentRef = useRef(null);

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
          lazy: false,
        },
        paused: true,
        onUpdate: () => {
          const progress = tl.progress();
          // console.log(progress);
          requestAnimationFrame(() => {
            updateAnimationState(progress);
          });
          // requestAnimationFrame(() => updateAnimationState(tlRef.current.progress()))
          // updateAnimationState(progress);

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
      tl.to(mountain3.current, { y: "-=100", opacity: 0, duration: 1 }, 0)
        .to(mountain2.current, { y: "-=50", opacity: 0 }, 0)
        .to(mountain1.current, { y: "+=80", opacity: 0, force3D: true }, 0)
        .to(cloudsBottom.current, { opacity: 0 }, 0)
        .to(cloudsLeft.current, { opacity: 0 }, 0)
        .to(cloudsRight.current, { opacity: 0 }, 0)
        .to(sun.current, { y: "-=310", duration: 2 }, 0)
        //  .to(copy.current, { y: "-250%", opacity: 1 }, 0)
        .to(
          character2ref.current,
          {
            y: "+=50",
            opacity: 1,
            ease: "power1.out",
          },
          1.5
        )
        .to(
          bg2UpRef.current,
          { opacity: 1, y: "+0", duration: 1, ease: "power2.out" },
          1.5
        );
      tl.timeScale(2);
      tlRef.current = tl;
    });

    return () => {
      ctx.revert();
      document.body.classList.remove("disable-scroll");
    };
  }, [loading, updateAnimationState]);

  useEffect(() => {
    if (loading) return;

    gsap.registerPlugin(ScrollTrigger);

    cloudAnimations.current = []; // Reset in case of reruns

    const createCloudAnimation = (ref) => {
      const animation = gsap.to(ref.current, {
        xPercent: -500,
        duration: 30,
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
    if (loading) return;

    if (mainText.current) {
      // Explicitly target the child elements in mainText
      const elements = mainText.current.querySelectorAll("p, h1, div");

      const tl = gsap.timeline({
        defaults: { ease: "power2.out", duration: 0.8 },
      });

      elements.forEach((el, index) => {
        tl.from(
          el,
          {
            opacity: 0,
            y: 30,
            delay: index === 0 ? 0.5 : 0, // Delay for the first element
          },
          index * 0.2
        ); // Stagger by 0.2 seconds
      });
    }
  }, [loading]);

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
        duration: 3,
      });
    }
  }, [loading]);

  const handleClick = useCallback(() => {
    if (tlRef.current) {
      if (hasPlayed) {
        // If the animation has been played, reverse it
        gsap.killTweensOf(tlRef.current);
        tlRef.current.timeScale(2).reverse();
        setHasPlayed(false);
      } else {
        // Otherwise, play the animation forward
        gsap.killTweensOf(tlRef.current);
        tlRef.current.play();
        setHasPlayed(true); // Mark the animation as played
      }
    }
  }, [hasPlayed]); // Add hasPlayed to dependencies to track changes

  const handleReset = useCallback(() => {
    if (tlRef.current) {
      gsap.killTweensOf(tlRef.current);
      tlRef.current.timeScale(2).reverse();
    }
  }, []);

  const handleMuteToggle = () => {
    setIsMuted(!isMuted); // Toggle mute state
  };

  if (loading) {
    return <div className="bg-white w-[100vw] h-[100vh]"></div>;
  } else {
    return (
      <div
        ref={contentRef}
        style={{ opacity: 0 }}
        className="parallax-outer-mobile will-change"
      >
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
            className={`character2-mobile ${
              textColorRef.current != "" ? "block" : "hidden"
            }`}
            width={500}
            height={500}
            // src={`${
            //   textColor != "" ? "/assets/Sword.webp" : "/assets/BowArrow.webp"
            // }`}
            src="/assets/char2updated.webp"
            alt="img-1"
            priority
          />
          <div  ref={mountain3} className="mountain-3-mobile ">
          <Image
            className={`${
              textColorRef.current === "" ? "block" : "hidden"
            }`}
            width={1000}
            height={1000}
            src="/assets/swordcharacter.webp"
            alt="img-1"
            
            // quality={50}
          />
          </div>
          {/* <video autoPlay muted loop className={`mountain-3 ${textColorRef.current === ""? "block": "hidden"} w-[10rem] h-auto `} >
          <source src="/assets/char1.mp4" type="video/mp4"/>
        </video> */}
          <Image
            ref={mountain2}
            className="mountain-2-mobile"
            src="/assets/background/page1/ground1.webp"
            width={2000}
            height={2000}
            alt="img-2"
            priority
          />
          <Image
            ref={mountain1}
            className="mountain-1-mobile"
            src="/assets/background/page1/ground2.webp"
            width={2000}
            height={2000}
            alt="img-3"
            priority
          />
          <Image
            ref={sun}
            className="sun-mobile"
            src="/assets/background/page1/sun.webp"
            width={500}
            height={500}
            alt="img-4"
            priority
          />
          <Image
            ref={cloudsBottom}
            className="clouds-bottom-mobile"
            src="/assets/clouds/cloud2.webp"
            width={500}
            height={500}
            alt="img-5"
            priority
          />
          <Image
            ref={cloudsLeft}
            className="clouds-left-mobile"
            src="/assets/clouds/cloud1.webp"
            width={500}
            height={500}
            alt="img-6"
            priority
          />
          <Image
            ref={cloudsRight}
            className="clouds-right-mobile"
            src="/assets/clouds/cloud2.webp"
            width={500}
            height={500}
            alt="img-7"
            priority
          />
          <div className="absolute top-6  right-8 z-[10] opacity-100 w-[10vw] sm:w-[8vw]  flex justify-center items-center gap-[2rem] sm:gap-[0rem]">
            <div className="w-full">
              <Link href="https://x.com/WeAreAscendants" target="_blank">
                <Image
                  src="/assets/twitter.png"
                  alt="twitter"
                  width={500}
                  height={500}
                  className={`w-[5vw] sm:w-[2.5vw] cursor-pointer relative z-[10] ${
                    textColorRef.current != "" ? "invert" : ""
                  }`}
                  priority
                />
              </Link>
            </div>
            <div className="w-full">
              <Link href="https://discord.gg/cNPdWZaVDw" target="_blank">
                <Image
                  src="/assets/discord.png"
                  alt="discord"
                  width={500}
                  height={500}
                  className={`w-[6vw] sm:w-[3.2vw] cursor-pointer relative z-[10] ${
                    textColorRef.current != "" ? "invert" : ""
                  }`}
                  priority
                />
              </Link>
            </div>
          </div>
          <div
            ref={mainText}
            className="relative z-10 top-[10%]  w-full sm:w-[60vw] maintext-mobile"
          >
            <p
              className={`text-center sm:text-right font-oskarig2 ${
                textColorRef.current != "" ? textColorRef.current : "text-white"
              } text-[1.2rem]  w-full sm:pb-[0.5rem]`}
            >
              ARE YOU READY TO
            </p>
            <div
              className={` maintext-sub  font-badaboom text-center sm:text-right text-[5.5rem] sm:text-[16vw] leading-[6rem] ${
                textColorRef.current != ""
                  ? textColorRef.current
                  : "text-[#FFF6C0]"
              } `}
            >
              ASCEND?
            </div>
            <div
              className={` font-oskarig2 text-[0.8rem] ${
                textColorRef.current != "" ? textColorRef.current : "text-white"
              } leading-[0.9rem]  pl-[3.5rem] pr-[3.5rem] sm:pl-[3.2rem] sm:pr-[0rem] lg:p-[0rem] text-justify maintext-sub2 sm:pt-[1rem] `}
            >
              After the shattering of the Auric Gem, chaos erupts across the surface and the depths below. Ancient powers stir, and four factions now fight for control of Aquarite - Earth's last hope for balance. In a world flooded and fractured, your choice will shape what rises from the ruins.
            </div>
            <div className="fixed bottom-[7rem] sm:bottom-[5rem]  flex items-center justify-center w-full">
              <button
                onClick={handleClick}
                className={`${
                  textColorRef.current != "" ? "bg-[#242424]" : "bg-[#FFEA23]"
                } rounded-bl-lg rounded-tr-lg ${
                  textColorRef.current != "" ? "text-white" : "text-black"
                } w-[13rem] sm:w-[11rem] text-[1.25rem] sm:text-[1rem] p-[.2rem] font-badaboom  cursor-pointer`}
              >
                {textColorRef.current == ""
                  ? "PLEDGE YOUR ALLEGIANCE"
                  : "Coming Soon"}
              </button>
            </div>
          </div>

          <div
            ref={backgroundDivRef}
            className="absolute top-0 left-0 w-full h-full z-[2] pointer-events-none"
          ></div>
          <div className="absolute bottom-[6rem] sm:bottom-[5rem] right-8 sm:right-2 z-[10] opacity-100 w-[10vw] flex justify-center items-center gap-[2rem] sm:gap-[0rem]">
            <div className="w-full">
              <Image
                src="/assets/mute.webp"
                alt="mute"
                className={`w-[5vw] sm:w-[2.5vw] cursor-pointer relative z-[10]`}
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
                className={`w-[5vw] sm:w-[2.5vw] cursor-pointer relative z-[10] `}
                onClick={handleMuteToggle}
                width={500}
                height={500}
                priority
              />
            </div>
          </div>
          <div className="absolute top-4  left-4 w-[10vw] sm:w-[5vw] z-[5]">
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
            className={`new-image absolute z-[2] top-[0%] w-[100%] h-[100vh] opacity-0`}
            src="/assets/animelinesver5.gif" // Replace with your image path
            alt="New Image"
            width={2000}
            height={2000}
            priority
            unoptimized
          />
        </div>
      </div>
    );
  }
}

export default ParallaxMobile;

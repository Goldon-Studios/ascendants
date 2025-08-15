import Image from "next/image";
import Parallax from "./components/Parallax";
import ParallaxMobile from "./components/ParallaxMobile";
import ParallaxTablet from "./components/ParallaxTablet";

export default function Home() {
  return (
    <>
      <div className="hidden xl:block">
      <Parallax />
      </div>
      <div className="hidden lg:block xl:hidden">
      <ParallaxTablet />
      </div>
      <div className="block lg:hidden">
        <ParallaxMobile />
      </div>
    </>
  );
}

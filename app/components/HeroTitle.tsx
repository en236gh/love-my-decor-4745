"use client";

import LottiePlayer from "./LottiePlayer";

type HeroTitleProps = {
  loaded: boolean;
};

export default function HeroTitle({ loaded }: HeroTitleProps) {

  const scrollDown = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: "smooth",
    });
  };

  return (
    <>
      <section
        className={`flex justify-center items-center py-16 px-8 pb-12 relative ${
          loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        } transition-all duration-700 delay-150`}
      >
        <div className="flex items-center">
          <h1 className="font-extrabold leading-none m-0 select-none text-[clamp(80px,16vw,148px)] -tracking-[0.045em]">
            <span
              className="inline-block bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(90deg, #be185d 0%, #fbcfe8 50%, #be185d 100%)",
                backgroundSize: "200% 100%",
                animation: "heroGradientMove 10s linear infinite",
              }}
            >
              NailTech
            </span>
          </h1>
        </div>
      </section>

      {/* animation and description below title */}
      <section
        className={`flex flex-col md:flex-row items-center justify-center py-8 px-4 ${
          loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        } transition-all duration-700 delay-300`}
      >
        <div className="w-40 h-40 md:w-48 md:h-48">
          <LottiePlayer width="100%" height="100%" />
        </div>

        <p className="max-w-lg text-center md:text-left text-lg leading-relaxed text-gray-700 mt-6 md:mt-0 md:ml-8">
        {`NailTech brings you the next generation of nail salon management. From appointment scheduling to inventory tracking, our platform is designed to make your business run smoothly while delighting your clients with flawless style.`.split(" ").map((word, idx) => (
       <span key={idx} className="interactive-word">{word}</span>
        ))}
       </p>
      </section>

     <style jsx>{`
  .interactive-word {
    display: inline-block;
    margin-right: 0.25em;  
    transition: color 0.3s ease, transform 0.2s ease;
    cursor: pointer;
  }

  .interactive-word:hover {
    color: #e91e8c; /* pink */
    transform: translateY(-2px); /* slight lift for interactivity */
  }

  @keyframes heroGradientMove {
    0% {
      background-position: 0% 50%;
    }
    100% {
      background-position: 200% 50%;
    }
  }
`}</style>

  
    </>
  );
}
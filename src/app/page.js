"use client";

import Image from "next/image";
import { useRef, useState } from "react";


export default function Home() {
  const noBtnRef = useRef(null);
  const videoRef = useRef(null);
  const yesVideoRef = useRef(null);

  const [frontPage, setFrontPage] = useState(true);
  const [yesClicked, setYesClicked] = useState(false);
  const [showVideo, setShowVideo] = useState(false);
  const [showYesVideo, setShowYesVideo] = useState(false);

  const babeName = "Ashabi";

  const moveButton = () => {
    const x = Math.random() * 140 - 70;
    const y = Math.random() * 100 - 50;
    if (noBtnRef.current) {
      noBtnRef.current.style.transform = `translate(${x}px, ${y}px)`;
    }
  };

  const openVideo = () => {
    setShowVideo(true);
    videoRef.current?.play();
  };

  const closeVideo = () => {
    videoRef.current?.pause();
    videoRef.current.currentTime = 0;
    setShowVideo(false);
  };

  const sendEmail = async () => {
  try {
    await fetch("/api/sendEmail", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        subject: "She said YES 💖",
        message: `${babeName} I love You,you just said yes to be Akorede Valentine Partner 💖`
      }),
    });
  } catch (err) {
    console.error("Email failed", err);
  }
};

  const handleYesClick = async () => {
  setYesClicked(true);

  sendEmail();

  // wait so message shows first
  setTimeout(() => {
    setShowYesVideo(true);
    yesVideoRef.current?.play();
  }, 1800); // 1.8 seconds
};

  const closeYesVideo = () => {
    yesVideoRef.current?.pause();
    yesVideoRef.current.currentTime = 0;
    setShowYesVideo(false);
  };
  
const images = Array.from({ length: 6 }, (_, i) => `/pic/img${(i % 3) + 1}.jpg`);

const imagePositions = [
  // TOP AREA
  { top: "6%", left: "6%" },
  { top: "8%", left: "70%" },
  { top: "18%", left: "30%" },
  { top: "26%", left: "75%" },
  { top: "34%", left: "12%" },
  { top: "42%", left: "60%" },

  // LOWER AREA (below card)
  { top: "6%", left: "20%" },
  { top: "8%", left: "50%" },
  { top: "18%", left: "80%" },
];


  return (
    <>
      {/* FRONT PAGE */}
      {frontPage && (         
        <div className="relative flex flex-col items-center justify-center min-h-screen bg-pink-300 text-white px-4">
          {/* CORNER IMAGE */}
          <div className="absolute top-4 right-4">
                  <Image
                    src="/pic/img3.jpg"
                    alt="Sorry"
                    width={80}
                    height={80}
                    className="rounded-xl shadow-lg"
                    priority
                  />
          </div>
          <h1 className=" italic text-4xl sm:text:6xl font-bold mb-6 text-center font-serif">
           I`m sorry  💖
          </h1>
          <p className="font-serif text-lg sm:text-xl mb-8 text-center italics">
            Please click next to continue
          </p>
          <button
            onClick={() => setFrontPage(false)}
            className="bg-white text-pink-500 px-10 py-4 rounded-full font-bold text-lg hover:scale-105 transition"
          >
            Next
          </button>
        </div>
      )}

      {/* VALENTINE PAGE */}
      {!frontPage && (
        <main className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-300 to-rose-200 overflow-hidden px-4">

          {/* DESKTOP SCATTERED IMAGES */}
          <div className="absolute inset-0 pointer-events-none hidden sm:block">
            {images.map((src, i) => (
              <Image
                key={i}
                src="/pic/img2.jpg"
                alt=""
                width={300}
                height={300}
                sizes="(max-width: 640px) 80px, 112px"
                className="absolute w-20 rounded-xl shadow-md opacity-60"
                style={{
                  top: imagePositions[i].top,
                  left: imagePositions[i].left,
                  transform: `rotate(${i % 2 === 0 ? -10 : 10}deg)`,
                }}
              />
            ))}
          </div>

          {/* MOBILE GRID IMAGES */}
          <div className="absolute inset-0 pointer-events-none grid grid-cols-3 gap-3 p-4 sm:hidden opacity-60">
            {images.slice(0, 3).map((src, i) => (
              <Image
                key={i}
                src= "/pic/img1.jpg"
                alt=""
                width={300}
                height={300}
                sizes="(max-width: 640px) 80px, 112px"
                className="w-full rounded-lg shadow-md"
              />
            ))}
          </div>
          {/* CLICKABLE VIDEO IMAGE */}
          <div className="pointer-events-auto cursor-pointer w-20 sm:w-32 rounded-xl absolute top-3/4 right-4 shadow-xl hover:scale-110 transition z-20">
            <p className="italic font-bold text-lg sm:text-xl text-center text-rose-500">check 💕 here</p>
            <Image
              src="/pic/IMG7.jpg"
              alt="Watch video"
              width={300}
              height={300}
              sizes="(max-width: 640px) 80px, 112px"
              onClick={openVideo}
            />
          </div>

          {/* MAIN CARD */}
          <div className="relative z-30 bg-white p-4 sm:p-24 rounded-2xl sm:rounded-3xl shadow-2xl text-center w-full max-w-[230px] sm:max-w-sm">
            <h1 className="italic text-2xl sm:text-3xl font-bold text-rose-500 mb-2">
              Hey {babeName} 💕
            </h1>

            <p className="text-gray-600 text-base sm:text-lg mb-6">
              Will you be my Valentine?
            </p>

            <div className="relative h-36 flex justify-center items-center">
              <button
                onClick={handleYesClick}
                className="px-6 sm:px-8 py-2 sm:py-3 bg-rose-500 text-white rounded-full text-lg hover:scale-110 transition"
              >
                Yes 💖
              </button>

              <button
                ref={noBtnRef}
                onMouseEnter={moveButton}
                onTouchStart={moveButton}
                className="absolute top-14 sm:top-16 left-20 sm:left-40 px-6 py-2 bg-gray-300 text-gray-700 rounded-full transition"
              >
                No 😢
              </button>
            </div>

            {yesClicked && (
              <div className="mt-4 text-lg font-bold text-rose-500 animate-bounce">
                YAYYYY 💘🎉 <br />
                You’re officially my Valentine 😌
              </div>
            )}
          </div>

          {/* VIDEO MODALS */}
          {showVideo && (
            <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 px-4">
              <div className= "relative bg-white rounded-2xl p-4 max-w-lg w-full">
                <button
                  onClick={closeVideo}
                  className="absolute top-2 right-3 text-xl font-bold"
                >
                  ✕
                </button>
                <video
                  ref={videoRef}
                  src="/video/vid2.MP4"
                  controls
                  autoPlay
                  playsInline
                  className="w-full max-h-[70vh] sm:max-h-[60vh] rounded-xl"
                />
              </div>
            </div>
          )}

          {showYesVideo && (
            <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 px-4">
              <div className="relative bg-white rounded-2xl p-4 max-w-md w-full">
                <button
                  onClick={closeYesVideo}
                  className="absolute top-2 right-3 text-xl font-bold text-black hover:text-gray-700"
                >
                  ✕
              </button>
                <video
                  ref={yesVideoRef}
                  src="/video/vid9.MP4"
                  controls
                  autoPlay
                  playsInline
                  className="w-full max-h-[70vh] sm:max-h-[60vh] rounded-xl"
                />
              </div>
            </div>
          )}

        </main>
      )}
    </>
  );
}

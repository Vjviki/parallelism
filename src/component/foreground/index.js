// import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import "./index.css";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const ParallaxPage = () => {
  // const videoRef = useRef(null);
  // const [showVideo, setShowVideo] = useState(false);

  // useEffect(() => {
  //   const handleScroll = () => {
  //     const triggerPoint = document.getElementById("video-section")?.offsetTop;
  //     const scrollY = window.scrollY + window.innerHeight;

  //     if (scrollY >= triggerPoint) {
  //       setShowVideo(true);
  //       videoRef.current?.play();
  //     } else {
  //       setShowVideo(false);
  //       videoRef.current?.pause();
  //     }
  //   };

  //   window.addEventListener("scroll", handleScroll);
  //   return () => window.removeEventListener("scroll", handleScroll);
  // }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="parallax bg1 section">
        <div className="overlay">
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            Welcome to the Wild
          </motion.h1>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            A breathtaking journey through mountains, forests, and oceans.
          </motion.p>
        </div>
      </section>

      {/* Content */}
      <section className="content">
        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          Towering natural giants that stretch toward the sky, mountains are
          symbols of strength, endurance, and timeless beauty. Draped in mist at
          dawn and painted gold at sunset, they offer breathtaking vistas and a
          sense of peace that words can barely capture.
        </motion.p>
      </section>

      {/* Forest Section */}
      <section className="parallax bg2 section">
        <div className="overlay">
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            Deep Forest Mountain
          </motion.h1>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            Explore the untouched green wilderness where nature whispers.
          </motion.p>
        </div>
      </section>

      {/* Content */}
      <section className="content">
        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          Majestic and serene, ice mountains rise like frozen fortresses, their
          peaks shimmering under the sun’s light. Layers of ancient ice and snow
          blanket their slopes, whispering tales of glacial ages long past.
        </motion.p>
      </section>

      <section className="parallax bg3 section">
        <div className="overlay">
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            Nature is Beautiful
          </motion.h1>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            The forests are the lungs of our land, purifying the air and giving
            life to countless species.
          </motion.p>
        </div>
      </section>

      {/* Video Section */}
      {/* <section id="video-section" className="video-section">
        {showVideo && (
          <video ref={videoRef} muted loop playsInline>
            <source
              src="https://res.cloudinary.com/df73pocxs/video/upload/v1744718479/samples/sea-turtle.mp4"
              type="video/mp4"
            />
          </video>
        )}
        <div className="video-overlay">
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            Deep Sea Wonders
          </motion.h1>
        </div>
      </section> */}

      <section className="content">
        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          The forests are the lungs of our land, purifying the air and giving
          life to countless species. They are sanctuaries of biodiversity, home to
          myriad plants and animals, each playing a vital role in the ecosystem.
          Walking through a forest, one can feel the pulse of life, hear the
          rustle of leaves, and witness the intricate web of life that sustains
          our planet.
        </motion.p>
      </section>

      {/* Final Section */}
      <section className="parallax bg4 section">
        <div className="overlay">
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            Thank You for Visiting
          </motion.h1>
        </div>
      </section>
    </div>
  );
};

export default ParallaxPage;

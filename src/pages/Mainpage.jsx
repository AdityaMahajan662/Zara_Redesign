import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import LocomotiveScroll from 'locomotive-scroll';
import 'locomotive-scroll/dist/locomotive-scroll.css';

const heroImages = [
  'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1600&q=80',
  'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1600&q=80',
];

const collections = [
  {
    title: 'New Heritage',
    description:
      'Tailored silhouettes with sculptural lines and indulgent textures in a monochrome palette.',
    palette: ['#f0d5b4', '#b79a7d'],
    image:
      'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Velvet Icons',
    description:
      'A luminous nod to Italian ateliers—draped velvets, hand-finished pleats, and opulent detailing.',
    palette: ['#8c6b8e', '#3b2d44'],
    image:
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Modern Atelier',
    description:
      'Soft architectural tailoring sculpted in recycled satin and silk-lined wool.',
    palette: ['#a5c4c4', '#3b5157'],
    image:
      'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1200&q=80',
  },
];

const testimonials = [
  {
    name: 'The Sartorialist',
    quote:
      '“A masterclass in balancing contemporary sharpness with the poetic softness of Italian couture.”',
  },
  {
    name: 'Vogue Italia',
    quote:
      '“An immersive experience that mirrors the immersive dreamscape of Via Montenapoleone.”',
  },
  {
    name: 'Elle',
    quote:
      '“Every silhouette reinvents the classics with daring movement and crafted nuance.”',
  },
];

const fadeIn = {
  hidden: { opacity: 0, y: 48 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
  },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.18 } },
};

const Mainpage = () => {
  const scrollRef = useRef(null);
  const mediaLoadedCount = useRef(0);

  useEffect(() => {
    if (!scrollRef.current) return undefined;

    const locomotive = new LocomotiveScroll({
      el: scrollRef.current,
      smooth: true,
      multiplier: 1.05,
      smartphone: {
        smooth: true,
        breakpoint: 0,
      },
      tablet: {
        smooth: true,
        breakpoint: 0,
      },
    });

    if (typeof window !== 'undefined') {
      window.__locomotive = locomotive;
    }

    return () => {
      if (
        typeof window !== 'undefined' &&
        window.__locomotive === locomotive
      ) {
        delete window.__locomotive;
      }
      locomotive.destroy();
    };
  }, []);

  const handleMediaLoaded = () => {
    mediaLoadedCount.current += 1;
    if (typeof window !== 'undefined' && window.__locomotive) {
      window.__locomotive.update();
    }
  };

  return (
    <div
      ref={scrollRef}
      data-scroll-container
      className="bg-[#f4f3ef] text-[#0a0a0a] font-sans antialiased selection:bg-[#0a0a0a] selection:text-[#f4f3ef]"
    >
      {/* Hero */}
      <motion.section
        id="studio"
        data-scroll-section
        className="relative min-h-screen overflow-hidden"
        initial="hidden"
        animate="visible"
        variants={fadeIn}
      >
        <div className="absolute inset-0 pointer-events-none">
          <motion.div
            className="absolute left-1/2 top-1/2 h-[140vh] w-[140vh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[linear-gradient(to_bottom_right,rgba(0,0,0,0.1),transparent,rgba(0,0,0,0.4))] blur-3xl"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>

        <div className="relative flex min-h-screen flex-col justify-between px-6 pb-16 pt-24 sm:px-12 lg:px-24">
          <motion.header
            className="flex items-center justify-between text-xs uppercase tracking-[0.45em] sm:text-sm"
            variants={fadeIn}
          >
            <span className="font-medium">Zara Atelier</span>
            <span className="font-light">Milano — 2025</span>
          </motion.header>

          <motion.div
            className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[auto_minmax(0,1fr)]"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={fadeIn} className="space-y-5 lg:space-y-8">
              <p className="text-xs uppercase tracking-[0.7em] text-[#8f8c86] sm:text-sm">
                Limited Capsule N°07
              </p>
              <h1 className="text-[17vw] leading-[0.8] uppercase sm:text-[14vw] lg:text-[11vw]">
                Zara
                <span className="block font-light text-[#c4b8a6]">Atelier</span>
              </h1>
              <motion.p
                className="max-w-xl text-base leading-relaxed text-[#3b372f] sm:text-lg"
                variants={fadeIn}
              >
                A convergence between Spanish minimalism and contemporary couture—crafted
                for a new nocturnal elegance. Discover hand-stitched metallic jacquards,
                fluid charmeuse, and sculpted tailoring that moves with cinematic grace.
              </motion.p>
              <motion.div className="flex gap-6 pt-2" variants={fadeIn}>
                <button className="rounded-full border border-[#0a0a0a] px-8 py-3 text-xs font-semibold uppercase tracking-[0.5em] transition-colors duration-500 hover:bg-[#0a0a0a] hover:text-[#f4f3ef]">
                  Discover
                </button>
                <button className="rounded-full border border-transparent bg-[#0a0a0a] px-8 py-3 text-xs font-semibold uppercase tracking-[0.5em] text-[#f4f3ef] transition-transform duration-500 hover:scale-105">
                  Lookbook
                </button>
              </motion.div>
            </motion.div>

            <motion.div
              className="grid gap-6 md:grid-cols-2"
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
            >
              {heroImages.map((src, index) => (
                <motion.figure
                  key={src}
                  variants={fadeIn}
                  className="relative overflow-hidden rounded-[36px] bg-black/5"
                >
                  <motion.img
                    src={src}
                    alt={`Zara Atelier capsule look ${index + 1}`}
                    className="h-full w-full object-cover filter brightness-[1.05] contrast-[1.05] saturate-[1.1]"
                    onLoad={handleMediaLoaded}
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                  />
                  <figcaption className="absolute bottom-6 left-6 text-xs uppercase tracking-[0.4em] text-white">
                    Look {index + 1}
                  </figcaption>
                </motion.figure>
              ))}
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          className="absolute inset-x-0 bottom-6 flex justify-center"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <span className="text-xs uppercase tracking-[0.6em] text-[#3b372f]">
            Scroll
          </span>
        </motion.div>
      </motion.section>

      {/* Collections */}
      <motion.section
        id="women"
        data-scroll-section
        className="mx-auto flex max-w-6xl flex-col gap-20 px-6 py-32 sm:px-12"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
      >
        <div className="space-y-4 text-center sm:text-left">
          <p className="text-xs uppercase tracking-[0.6em] text-[#8f8c86]">
            Capsule Spotlight
          </p>
          <h2 className="text-4xl uppercase tracking-[0.35em] text-[#0a0a0a] sm:text-5xl">
            Women&apos;s Edition
          </h2>
        </div>

        <div className="grid gap-12 lg:grid-cols-3">
          {collections.map(({ title, description, image, palette }, index) => (
            <motion.article
              key={title}
              className="group relative overflow-hidden rounded-[42px] border border-[#efe9dd] bg-[linear-gradient(160deg,rgba(255,255,255,0.75),rgba(237,228,213,0.45))] shadow-[0_40px_120px_-60px_rgba(0,0,0,0.45)] backdrop-blur-xl"
              variants={fadeIn}
              whileHover={{ y: -14 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="absolute inset-0 opacity-0 transition group-hover:opacity-100">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.45),transparent_60%)]" />
                <div
                  className="absolute -top-24 right-[-40%] h-80 w-80 rounded-full blur-[140px]"
                  style={{ background: palette[0] }}
                />
                <div
                  className="absolute -bottom-24 left-[-40%] h-80 w-80 rounded-full blur-[160px]"
                  style={{ background: palette[1] }}
                />
              </div>

              <motion.img
                src={image}
                alt={title}
                className="h-[420px] w-full object-cover filter brightness-[1.08] contrast-[1.08] saturate-[1.12]"
                onLoad={handleMediaLoaded}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              />

              <div className="flex flex-col gap-5 px-8 pb-10 pt-8">
                <div className="flex items-center justify-between text-[0.6rem] uppercase tracking-[0.45em] text-[#8f8c86]">
                  <span>Edition 0{index + 1}</span>
                  <div className="flex gap-2">
                    {palette.map((color) => (
                      <span
                        key={color}
                        className="h-3 w-3 rounded-full"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>
                <h3 className="text-2xl uppercase tracking-[0.45em] text-[#0a0a0a]">
                  {title}
                </h3>
                <p className="text-sm leading-relaxed text-[#3b372f]">
                  {description}
                </p>
                <button className="self-start rounded-full border border-[#0a0a0a] px-5 py-2 text-[0.6rem] uppercase tracking-[0.45em] transition hover:bg-[#0a0a0a] hover:text-[#f4f3ef]">
                  View Looks
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </motion.section>

      {/* Runway Motion */}
      <section
        id="runway"
        data-scroll-section
        className="relative overflow-hidden bg-[#0a0a0a] text-[#f4f3ef]"
      >
        <div className="absolute inset-0">
          <motion.div
            className="absolute -left-[10%] top-0 h-full w-[120%] bg-[radial-gradient(circle_at_top,#ffffff11,transparent_55%)]"
            animate={{ scale: [1, 1.03, 1] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>

        <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-14 px-6 py-28 sm:px-12 lg:flex-row">
          <motion.div
            className="w-full space-y-6 lg:w-1/2"
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <p className="text-xs uppercase tracking-[0.6em] text-[#d8d2c4]">
              Runway Immersion
            </p>
            <h2 className="text-5xl uppercase tracking-[0.2em] leading-[1.1] sm:text-6xl">
              Motion
              <span className="block font-light text-[#978d7c]">Study</span>
            </h2>
            <p className="text-sm leading-relaxed text-[#f2efe7cc] sm:text-base">
              Captured in 4K noir cinematography, each piece is engineered for movement.
              The capsule introduces kinetic pleating and weightless crepe for a
              gravity-defying drape inspired by the world&apos;s most iconic runways.
            </p>
            <div className="flex flex-wrap gap-4 text-[0.65rem] uppercase tracking-[0.4em] text-[#978d7c]">
              <span className="rounded-full border border-[#978d7c] px-4 py-2">
                Kinetic Pleating
              </span>
              <span className="rounded-full border border-[#978d7c] px-4 py-2">
                Velvet Grain
              </span>
              <span className="rounded-full border border-[#978d7c] px-4 py-2">
                Midnight Satin
              </span>
            </div>
          </motion.div>

          <motion.div
            className="relative w-full overflow-hidden rounded-[40px] lg:w-1/2"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.video
              muted
              autoPlay
              loop
              playsInline
              className="h-full w-full object-cover filter brightness-[1.05] contrast-[1.08] saturate-[1.1]"
              onLoadedData={handleMediaLoaded}
              src="https://static.zara.net/video///2024/I/0/1/p/3664/240/712/2/w/1024/3664240712_15_1_1.mp4?ts=1728894579080"
            />
          </motion.div>
        </div>
      </section>

      {/* Statement Banner */}
      <section
        id="men"
        data-scroll-section
        className="relative overflow-hidden bg-[#f4f3ef] py-24"
      >
        <motion.div
          className="flex whitespace-nowrap text-[17vw] uppercase leading-none text-[#e0dacf] sm:text-[13vw]"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
        >
          <span className="px-8">Zara Atelier</span>
          <span className="px-8 text-[#c4b8a6]">Nocturne</span>
          <span className="px-8">Mens Capsule</span>
          <span className="px-8 text-[#c4b8a6]">Nocturne</span>
        </motion.div>
      </section>

      {/* Testimonials */}
      <motion.section
        id="editorial"
        data-scroll-section
        className="mx-auto max-w-5xl space-y-12 px-6 py-28 sm:px-12"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="space-y-3 text-center">
          <p className="text-xs uppercase tracking-[0.6em] text-[#8f8c86]">
            Press
          </p>
          <h3 className="text-3xl uppercase tracking-[0.4em] sm:text-4xl">
            Revered
          </h3>
        </div>
        <div className="grid gap-12 lg:grid-cols-3">
          {testimonials.map(({ name, quote }) => (
            <motion.blockquote
              key={name}
              className="space-y-6 rounded-[30px] border border-[#dad4c8] bg-white/60 p-8 text-left backdrop-blur-md"
              variants={fadeIn}
              data-scroll
              data-scroll-speed="0.2"
            >
              <p className="text-sm leading-relaxed text-[#3b372f] sm:text-base">
                {quote}
              </p>
              <cite className="block text-xs uppercase tracking-[0.5em] text-[#8f8c86]">
                {name}
              </cite>
            </motion.blockquote>
          ))}
        </div>
      </motion.section>

      {/* Closing CTA */}
      <section
        data-scroll-section
        className="relative overflow-hidden bg-[#0a0a0a] text-[#f4f3ef]"
      >
        <div className="absolute inset-0">
          <motion.div
            className="absolute inset-0 bg-[radial-gradient(circle_at_center,#ffffff11,transparent_60%)]"
            animate={{ opacity: [0.6, 0.85, 0.6] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>

        <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-10 px-6 py-28 text-center sm:px-12">
          <p className="text-xs uppercase tracking-[0.6em] text-[#d8d2c4]">
            Capsule 07: Nightfall
          </p>
          <h4 className="text-5xl uppercase tracking-[0.3em] leading-tight sm:text-6xl">
            Reserve the Collection
          </h4>
          <p className="max-w-2xl text-sm leading-relaxed text-[#f2efe7cc] sm:text-base">
            Private fittings open in select flagship locations across Madrid, Milan,
            and Tokyo. Schedule an appointment with our atelier stylists to create a
            bespoke ensemble from the Zara Atelier Nightfall capsule.
          </p>
          <motion.button
            className="rounded-full border border-[#f4f3ef] px-10 py-4 text-xs font-semibold uppercase tracking-[0.5em] transition-colors duration-500 hover:bg-[#f4f3ef] hover:text-[#0a0a0a]"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
          >
            Book Now
          </motion.button>
        </div>
      </section>
    </div>
  );
};

export default Mainpage;

import React from 'react';
import { motion } from 'framer-motion';

const inputVariants = {
  rest: { opacity: 0.6, y: 0 },
  focus: {
    opacity: 1,
    y: -4,
    transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
  },
};

const spotlights = [
  {
    title: 'Nightfall Capsule',
    image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Velvet Icons',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Atelier Bag',
    image: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=800&q=80',
  },
];

const SignIn = () => {
  return (
    <section
      id="signin"
      className="relative min-h-screen overflow-hidden bg-[#0b0b0d] pt-32 text-[#f7f5f0] sm:pt-40"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(247,245,240,0.14),transparent_60%)]" />
      <div className="absolute inset-y-0 right-0 w-2/3 bg-[linear-gradient(150deg,rgba(246,225,195,0.18),rgba(12,12,16,0.75))] blur-3xl" />
      <div className="absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-[#f0d5b4]/20 blur-[160px]" />

      <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 py-16 sm:px-12 lg:flex-row lg:items-center lg:gap-24">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-8 text-center lg:max-w-md lg:text-left"
        >
          <p className="text-xs uppercase tracking-[0.6em] text-[#b9b4ab]">Zara Atelier</p>
          <h1 className="text-5xl uppercase tracking-[0.3em] leading-tight sm:text-6xl">
            Welcome Back
          </h1>
          <p className="max-w-xl text-sm leading-relaxed text-[#d3cec4] sm:text-base">
            Enter the maison circle for early access to capsule drops, runway editorials, and
            tailored styling appointments across Madrid, Milan, and Tokyo.
          </p>
          <div className="mx-auto flex max-w-md flex-wrap justify-center gap-3 text-[0.6rem] uppercase tracking-[0.45em] text-[#9e968b] lg:justify-start">
            {['Private Salons', 'Runway Invitations', 'Personalised Lookbook'].map((chip) => (
              <span
                key={chip}
                className="rounded-full border border-[#3f3930] px-4 py-2 transition hover:border-[#f0d5b4] hover:text-[#f0d5b4]"
              >
                {chip}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="relative mt-16 w-full max-w-xl overflow-hidden rounded-[40px] border border-white/10 bg-[linear-gradient(145deg,rgba(15,15,18,0.88),rgba(48,37,30,0.72))] px-6 py-10 shadow-[0_50px_130px_-60px_rgba(0,0,0,0.65)] backdrop-blur-2xl sm:px-10"
        >
          <div className="pointer-events-none absolute -right-24 top-16 h-64 w-64 rounded-full bg-[#f0d5b4]/10 blur-[120px]" />
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(160deg,rgba(255,255,255,0.05),transparent_65%)]" />
          <motion.div
            className="relative mb-8 flex items-center justify-between text-[0.6rem] uppercase tracking-[0.45em] text-[#9c9388]"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="rounded-full border border-white/20 px-4 py-2 text-[#f0d5b4]">
              Members Lounge
            </span>
            <span>Milano · Madrid · Tokyo</span>
          </motion.div>

          <form className="space-y-8">
            <div className="space-y-6">
              <motion.label
                className="block text-xs uppercase tracking-[0.5em] text-[#b9b4ab]"
                initial="rest"
                whileFocus="focus"
              >
                Email
                <motion.input
                  variants={inputVariants}
                  className="mt-3 w-full rounded-full border border-white/15 bg-transparent px-6 py-4 text-sm uppercase tracking-[0.35em] text-[#f7f5f0] placeholder:text-[#66616a] focus:outline-none"
                  type="email"
                  placeholder="atelier@zara.com"
                />
              </motion.label>

              <motion.label
                className="block text-xs uppercase tracking-[0.5em] text-[#b9b4ab]"
                initial="rest"
                whileFocus="focus"
              >
                Password
                <motion.input
                  variants={inputVariants}
                  className="mt-3 w-full rounded-full border border-white/15 bg-transparent px-6 py-4 text-sm uppercase tracking-[0.35em] text-[#f7f5f0] placeholder:text-[#66616a] focus:outline-none"
                  type="password"
                  placeholder="••••••••"
                />
              </motion.label>
            </div>

            <div className="flex flex-col gap-4 text-[0.65rem] uppercase tracking-[0.4em] text-[#9c9388] sm:flex-row sm:items-center sm:justify-between">
              <label className="inline-flex items-center gap-3">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-white/30 bg-transparent accent-[#f0d5b4]"
                />
                Remember Me
              </label>
              <button type="button" className="text-[#f0d5b4] underline underline-offset-4">
                Forgot Password
              </button>
            </div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="w-full rounded-full border border-[#f7f5f0] bg-[#f7f5f0] py-4 text-xs font-semibold uppercase tracking-[0.5em] text-[#0b0b0d] transition hover:bg-transparent hover:text-[#f7f5f0]"
            >
              Sign In
            </motion.button>
          </form>

          <div className="mt-10 space-y-4 text-center text-[0.65rem] uppercase tracking-[0.4em] text-[#9c9388]">
            <p>Or continue with</p>
            <div className="flex justify-center gap-4">
              {['Apple', 'Google', 'Facebook'].map((provider) => (
                <button
                  key={provider}
                  className="rounded-full border border-white/15 px-5 py-2 transition hover:border-white hover:bg-white/10"
                >
                  {provider}
                </button>
              ))}
            </div>
          </div>

          <div className="relative mt-12 space-y-4">
            <p className="text-xs uppercase tracking-[0.55em] text-[#b9b4ab]">
              Spotlight Capsules
            </p>
            <div className="grid gap-4 sm:grid-cols-3">
              {spotlights.map(({ title, image }) => (
                <motion.figure
                  key={title}
                  className="overflow-hidden rounded-3xl border border-white/10"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  <img
                    src={image}
                    alt={title}
                    className="h-28 w-full object-cover"
                  />
                  <figcaption className="px-4 py-3 text-[0.6rem] uppercase tracking-[0.45em] text-[#d3cec4]">
                    {title}
                  </figcaption>
                </motion.figure>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SignIn;


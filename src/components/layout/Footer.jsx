import React from 'react';
import { motion } from 'framer-motion';

const footerLinks = [
  {
    title: 'Collections',
    items: ['New Arrivals', 'Limited Capsule', 'Runway Archive', 'Studio Essentials'],
  },
  {
    title: 'Experience',
    items: ['Appointments', 'Virtual Styling', 'Atelier Services', 'Gift Concierge'],
  },
  {
    title: 'About',
    items: ['Sustainability', 'Craftsmanship', 'Press', 'Careers'],
  },
];

const socialLinks = ['Instagram', 'Pinterest', 'TikTok', 'YouTube'];

const Footer = () => {
  return (
    <footer className="relative overflow-hidden bg-[#0b0b0d] text-[#f7f5f0]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(255,255,255,0.12),transparent_55%)]" />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-16 px-6 py-24 sm:px-12">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between"
        >
          <div className="space-y-5">
            <p className="text-xs uppercase tracking-[0.6em] text-[#b9b4ab]">
              Zara Atelier
            </p>
            <h2 className="text-4xl uppercase tracking-[0.3em] leading-tight sm:text-5xl">
              Fashioning Tomorrow
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-[#dbd7cfcc] sm:text-base">
              Join our maison circle for early access to capsule drops, atelier events, and
              curated editorials straight from the runway.
            </p>
          </div>
          <form className="flex w-full flex-col gap-4 md:w-[340px]">
            <label htmlFor="footer-email" className="text-xs uppercase tracking-[0.45em] text-[#b9b4ab]">
              Be First To Know
            </label>
            <div className="flex rounded-full border border-[#2d2d33] bg-[#121216] px-2 py-2">
              <input
                id="footer-email"
                type="email"
                placeholder="Email"
                className="w-full bg-transparent px-4 text-sm uppercase tracking-[0.35em] text-[#f7f5f0] placeholder:text-[#5a5a65] focus:outline-none"
              />
              <motion.button
                type="submit"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="rounded-full bg-[#f7f5f0] px-6 py-2 text-xs font-semibold uppercase tracking-[0.45em] text-[#0b0b0d]"
              >
                Join
              </motion.button>
            </div>
          </form>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4"
        >
          {footerLinks.map(({ title, items }) => (
            <div key={title} className="space-y-4">
              <p className="text-xs uppercase tracking-[0.45em] text-[#b9b4ab]">
                {title}
              </p>
              <ul className="space-y-3 text-sm uppercase tracking-[0.35em] text-[#f7f5f0cc]">
                {items.map((item) => (
                  <li
                    key={item}
                    className="transition-colors duration-300 hover:text-[#f0d5b4]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.45em] text-[#b9b4ab]">
              Connect
            </p>
            <ul className="space-y-3 text-sm uppercase tracking-[0.35em] text-[#f7f5f0cc]">
              {socialLinks.map((link) => (
                <li
                  key={link}
                  className="transition-colors duration-300 hover:text-[#f0d5b4]"
                >
                  {link}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="flex flex-col gap-4 border-t border-white/10 py-8 text-[0.6rem] uppercase tracking-[0.4em] text-[#6f6f78] sm:flex-row sm:items-center sm:justify-between"
        >
          <p>© {new Date().getFullYear()} Zara Atelier. Crafted in Madrid & Milan.</p>
          <div className="flex flex-wrap gap-4">
            <span className="transition-colors hover:text-[#f0d5b4]">
              Privacy
            </span>
            <span className="transition-colors hover:text-[#f0d5b4]">
              Terms
            </span>
            <span className="transition-colors hover:text-[#f0d5b4]">
              Accessibility
            </span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
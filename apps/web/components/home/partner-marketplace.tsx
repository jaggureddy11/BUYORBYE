"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const partners = [
  {
    id: "amazon",
    name: "Amazon",
    href: "/partners/amazon",
    brandColor: "#FF9900",
    logo: "https://logos-world.net/wp-content/uploads/2020/04/Amazon-Logo.png",
  },
  {
    id: "flipkart",
    name: "Flipkart",
    href: "/partners/flipkart",
    brandColor: "#047BD5",
    logo: "https://logos-world.net/wp-content/uploads/2020/11/Flipkart-Logo.png",
  },
  {
    id: "myntra",
    name: "Myntra",
    href: "/partners/myntra",
    brandColor: "#FF3F6C",
    logo: "https://cdn.worldvectorlogo.com/logos/myntra-1.svg",
  },
  {
    id: "ajio",
    name: "Ajio",
    href: "/partners/ajio",
    brandColor: "#000000",
    logo: "https://cdn.worldvectorlogo.com/logos/ajio-1.svg",
  },
];

const containerVariants = {
  animate: {
    x: [0, -640],
    transition: {
      x: {
        repeat: Infinity,
        repeatType: "loop",
        duration: 10,
        ease: "linear",
      },
    },
  },
};

export function PartnerMarketplace() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <h2 className="mb-12 text-center font-display text-3xl font-semibold uppercase tracking-[0.25em] text-black">
        Shopping Platforms
      </h2>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {partners.map((partner) => (
          <PartnerCard key={partner.id} partner={partner} />
        ))}
      </div>
      {/* Rolling Logos Animation */}
      <div className="mt-16 overflow-hidden">
        <motion.div
          className="flex space-x-8"
          animate={{
            x: [0, -608],
            transition: {
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 20,
                ease: "linear",
              },
            },
          }}
        >
          {[...partners, ...partners].map((partner, index) => (
            <div
              key={`${partner.id}-rolling-${index}`}
              className="flex-shrink-0"
            >
              <div className="flex h-16 w-32 items-center justify-center">
                {partner.id === "ajio" ? (
                  <div className="text-xl font-bold text-black">AJIO</div>
                ) : (
                  <Image
                    src={partner.logo}
                    alt={`${partner.name} logo`}
                    width={80}
                    height={40}
                    className="object-contain"
                  />
                )}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function PartnerCard({
  partner,
}: {
  partner: (typeof partners)[number];
}) {

  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
    >
      <Link
        href={partner.href}
        className="group block rounded-lg border-2 border-black bg-white p-8 shadow-[0_4px_0_0_rgba(0,0,0,1)] transition-all hover:shadow-[0_8px_0_0_rgba(0,0,0,1)]"
      >
        <div className="flex h-24 items-center justify-center">
          {partner.id === "ajio" ? (
            <div className="text-3xl font-bold text-black">AJIO</div>
          ) : (
            <Image
              src={partner.logo}
              alt={`${partner.name} logo`}
              width={120}
              height={40}
              className="object-contain"
            />
          )}
        </div>
        <div className="mt-6 flex items-center justify-center gap-2">
          <p className="text-center text-lg font-semibold uppercase tracking-wide text-black">
            {partner.name}
          </p>
          <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </Link>
    </motion.div>
  );
}


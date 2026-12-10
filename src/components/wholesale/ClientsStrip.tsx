"use client";

import { useState } from "react";

type Sector = "Government" | "Public" | "Private" | "Export";

type Client = { name: string; tag: string; logo?: string };
type Group = { title?: string; clients: Client[] };
type SectorData = { blurb: string; groups: Group[] };

const clientsData: Record<Sector, SectorData> = {
  Government: {
    blurb:
      "Trusted Grade-I supplier to Royal institutions, ministries and government bodies across the Sultanate, including plants and landscaping supply for national celebrations.",
    groups: [
      {
        clients: [
          { name: "Royal Oman Police (ROP)", tag: "Government / Security", logo: "/images/clients/rop.jpg" },
          { name: "Diwan of Royal Court", tag: "Royal institution", logo: "/images/clients/oman-emblem.png" },
          { name: "Royal Palaces", tag: "Royal institution", logo: "/images/clients/oman-emblem.png" },
          { name: "Royal Guard of Oman (RGO)", tag: "Government / Security", logo: "/images/clients/rgo.png" },
          { name: "Royal Court Affairs (RCA)", tag: "Royal institution", logo: "/images/clients/oman-emblem.png" },
          { name: "Ministry of Defence / Sultan's Armed Forces", tag: "Government / Defence", logo: "/images/clients/oman-emblem.png" },
          {
            name: "Ministry of Agriculture, Fisheries and Water Resources",
            tag: "Ministry",
            logo: "/images/clients/oman-emblem.png",
          },
          { name: "National Day celebrations", tag: "National events" },
        ],
      },
    ],
  },
  Public: {
    blurb:
      "Supplying public institutions, municipalities and government-linked companies with plants, growing media and irrigation solutions.",
    groups: [
      {
        clients: [
          { name: "Public parks & municipal beautification projects", tag: "Public projects" },
          { name: "Government schools, hospitals & universities", tag: "Public institutions" },
        ],
      },
    ],
  },
  Private: {
    blurb:
      "Preferred supplier to Oman's leading nurseries, landscaping contractors, developers, hotels and retailers.",
    groups: [
      {
        title: "Nurseries & Garden Centres",
        clients: [
          { name: "Local nurseries across Al Seeb", tag: "Nurseries" },
          { name: "Garden centres in Muscat, Sohar, Nizwa & Salalah", tag: "Garden centres" },
        ],
      },
      {
        title: "Contracting, Landscaping & Business Groups",
        clients: [
          { name: "Al Tasnim Group", tag: "Contracting group", logo: "/images/clients/al-tasnim.png" },
          { name: "Al Naba Group", tag: "Business group", logo: "/images/clients/ambition-unlimited.webp" },
          { name: "Al Khalili Group", tag: "Business group", logo: "/images/clients/al-khalili-group.webp" },
          { name: "Kalhat Group", tag: "Business group", logo: "/images/clients/kalhat.webp" },
          { name: "Other landscaping contractors", tag: "Landscaping" },
        ],
      },
      {
        title: "Hotels, Retail & Growers",
        clients: [
          { name: "Hotels and resorts", tag: "Hospitality" },
          { name: "Lulu Hypermarkets", tag: "Retail", logo: "/images/clients/lulu.png" },
          { name: "Nesto Hypermarket", tag: "Retail", logo: "/images/clients/nesto.png" },
        ],
      },
    ],
  },
  Export: {
    blurb:
      "Extending our reach beyond Oman through trading partners and our sister company in India.",
    groups: [
      {
        clients: [
          { name: "Garware Group, India", tag: "Export", logo: "/images/clients/garware.png" },
          { name: "Ravenia International LLP, India", tag: "Sister company" },
          { name: "Trading partners in the UAE", tag: "Export / Partners" },
          { name: "Trading partners in Yemen", tag: "Export / Partners" },
          { name: "Other export buyers", tag: "Export" },
        ],
      },
    ],
  },
};

const sectors: Sector[] = ["Government", "Public", "Private", "Export"];

function ClientCard({ client }: { client: Client }) {
  return (
    <div className="flex w-full flex-col items-center justify-center gap-2 rounded-xl border border-forest-900/5 bg-white p-4 text-center shadow-sm transition-all hover:shadow-md sm:w-56 min-h-[132px]">
      {client.logo ? (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src={client.logo}
          alt={`${client.name} logo`}
          loading="lazy"
          className="h-14 w-28 object-contain"
        />
      ) : (
        <div className="grid h-14 w-14 place-items-center rounded-full bg-forest-800 text-sm font-bold tracking-wide text-white">
          {client.name
            .replace(/[^A-Za-z ]/g, "")
            .split(" ")
            .filter((w) => w.length > 2 && w[0] === w[0].toUpperCase())
            .slice(0, 2)
            .map((w) => w[0])
            .join("")
            .toUpperCase() || client.name[0]}
        </div>
      )}
      <span className="text-[13px] font-bold leading-snug text-forest-950">{client.name}</span>
      <span className="text-[10px] font-semibold uppercase tracking-wider text-forest-700/70">
        {client.tag}
      </span>
    </div>
  );
}

export default function ClientsStrip() {
  const [activeSector, setActiveSector] = useState<Sector>("Government");
  const data = clientsData[activeSector];

  return (
    <section id="clients" className="bg-cream-100 py-16 md:py-20 border-t border-forest-900/10">
      <div className="container-page">
        <div className="mx-auto max-w-lg text-center reveal-on-scroll">
          <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-forest-700">
            Our Clients
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold text-forest-950 sm:text-3xl">
            Proud to Work With
          </h2>
        </div>

        {/* Tabs */}
        <div className="mt-8 flex flex-wrap justify-center gap-2 reveal-on-scroll">
          {sectors.map((sector) => (
            <button
              key={sector}
              onClick={() => setActiveSector(sector)}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition-all duration-200 ${
                activeSector === sector
                  ? "bg-forest-800 text-white shadow-md"
                  : "bg-white text-forest-800 border border-forest-900/10 hover:bg-forest-50"
              }`}
            >
              {sector}
            </button>
          ))}
        </div>

        <p className="mx-auto mt-6 max-w-2xl text-center text-sm text-forest-900/70">{data.blurb}</p>

        {/* Client groups */}
        <div className="mt-8 space-y-10">
          {data.groups.map((group, i) => (
            <div key={group.title ?? i}>
              {group.title ? (
                <h3 className="mb-4 text-center text-sm font-bold uppercase tracking-wider text-forest-800">
                  {group.title}
                </h3>
              ) : null}
              <div className="flex flex-wrap justify-center gap-4">
                {group.clients.map((c) => (
                  <ClientCard key={c.name} client={c} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

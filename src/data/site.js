// TVC site content. Edit entries here; every page reads from this file.
// Logos live in public/assets/logos/white/<logo>.png (white on transparent). ratio = width / height of that file.
// sector: one of the "sectors" below, or "" to show the company under All only.
// featured: position in the Home portfolio snapshot (1-8). short / homeTag: Home-only overrides.
// team photo: file in public/assets/team/, or "" to show an initials monogram.
export default {
  "heroWords": [
    "legacy",
    "physical",
    "regulated",
    "essential",
    "overlooked",
    "foundational"
  ],
  "sectors": [
    "Industrial & Advanced Manufacturing",
    "Energy & AI Infrastructure",
    "Healthcare & Applied Bio",
    "Aerospace, Defense & Critical Materials"
  ],
  // Logos shown first in the Home logo reel, in this order. Every other company with a logo follows.
  "marqueeFirst": [
    "Orbem",
    "Unnatural Products",
    "Wonderbelly",
    "Gravitics",
    "coding.bio",
    "Liferaft",
    "Phasic Energy",
    "Terrion",
    "Axiom Space",
    "Fluidstack",
    "Life Biosciences",
    "Universal Quantum"
  ],
  "companies": [
    {
      "name": "X-Energy",
      "logo": "x-energy",
      "ratio": 1,
      "desc": "Advanced nuclear energy to empower Earth. Small modular reactors for the AI-era grid.",
      "short": "Advanced nuclear energy to empower Earth.",
      "sector": "Energy & AI Infrastructure",
      "tag": "NASDAQ: XE",
      "homeTag": "IPO",
      "featured": 1,
      "url": "https://x-energy.com/"
    },
    {
      "name": "Axiom Space",
      "logo": "axiom",
      "ratio": 3.24,
      "desc": "Missions to the International Space Station today. The world's first commercial space station tomorrow.",
      "short": "Missions to the ISS today. The world's first commercial space station tomorrow.",
      "sector": "Aerospace, Defense & Critical Materials",
      "tag": "Unicorn",
      "featured": 2,
      "url": "https://www.axiomspace.com/"
    },
    {
      "name": "Universal Quantum",
      "logo": "universal-quantum",
      "ratio": 4.01,
      "desc": "Building the world's most scalable quantum computer.",
      "sector": "Energy & AI Infrastructure",
      "tag": "",
      "featured": 5,
      "url": "https://universalquantum.com/"
    },
    {
      "name": "Orbem",
      "logo": "orbem",
      "ratio": 5.47,
      "desc": "Fast, accurate, and accessible AI-powered MRI imaging solutions.",
      "short": "Fast, accurate, accessible AI-powered MRI imaging.",
      "sector": "Industrial & Advanced Manufacturing",
      "tag": "",
      "featured": 7,
      "url": "https://orbem.ai/"
    },
    {
      "name": "Life Biosciences",
      "logo": "life-bio",
      "ratio": 1.96,
      "desc": "A longevity company with a diversified portfolio of therapies to extend the healthy human lifespan.",
      "short": "A diversified portfolio of therapies to extend the healthy human lifespan.",
      "sector": "Healthcare & Applied Bio",
      "tag": "",
      "featured": 4,
      "url": "https://www.lifebiosciences.com/"
    },
    {
      "name": "Unnatural Products",
      "logo": "unnatural-products",
      "ratio": 11.1,
      "desc": "Unlocking macrocycle drug discovery through machine learning and massively parallel synthesis.",
      "short": "Macrocycle drug discovery through ML and massively parallel synthesis.",
      "sector": "Healthcare & Applied Bio",
      "tag": "",
      "featured": 6,
      "url": "https://www.unnaturalproducts.com/"
    },
    {
      "name": "FlyteHealth",
      "logo": "flytehealth",
      "ratio": 3.54,
      "desc": "Specialist virtual care for obesity and metabolic health, built around clinical outcomes rather than consumer subscriptions.",
      "sector": "Healthcare & Applied Bio",
      "tag": "",
      "url": "https://www.flytehealth.com/"
    },
    {
      "name": "Wonderbelly",
      "logo": "wonderbelly",
      "ratio": 3.92,
      "desc": "Better-for-you, better-for-the-planet gut health products. Acquired by Procter & Gamble.",
      "short": "Better-for-you gut health products. Acquired by Procter & Gamble.",
      "sector": "Healthcare & Applied Bio",
      "tag": "Exit",
      "featured": 8,
      "url": "https://wonderbelly.com/"
    },
    {
      "name": "Mimikai",
      "logo": "mimikai",
      "ratio": 0.79,
      "desc": "The first new EPA-approved insect repellent active in 25 years, derived from wild tomatoes.",
      "sector": "Healthcare & Applied Bio",
      "tag": "",
      "url": "https://beautymatter.com/articles/mimikai-bug-repellent-takes-on-deet"
    },
    {
      "name": "Fluidstack",
      "logo": "fluidstack",
      "ratio": 4.55,
      "desc": "The AI cloud for frontier labs — GPU capacity at gigawatt scale, powering the training runs of the world's leading AI companies.",
      "short": "The AI cloud for frontier labs — GPU capacity at gigawatt scale.",
      "sector": "Energy & AI Infrastructure",
      "tag": "Decacorn",
      "featured": 3,
      "url": "https://www.fluidstack.io/"
    },
    {
      "name": "Mach",
      "logo": "mach",
      "ratio": 5.93,
      "desc": "Comprehensive autonomous solutions for off-road industries.",
      "sector": "Industrial & Advanced Manufacturing",
      "tag": "",
      "url": "https://mach.io/"
    },
    {
      "name": "Cocoon Carbon",
      "logo": "cocoon-carbon",
      "ratio": 6.67,
      "desc": "Low-carbon construction materials for the builders of tomorrow.",
      "sector": "Industrial & Advanced Manufacturing",
      "tag": "",
      "url": "https://www.cocooncarbon.com/"
    },
    {
      "name": "Caravel Bio",
      "logo": "caravel-bio",
      "ratio": 2.21,
      "desc": "Powerful enzymatic solutions for sustainable chemical production through a novel spore-display technique.",
      "sector": "Industrial & Advanced Manufacturing",
      "tag": "",
      "url": "https://www.caravel.bio/"
    },
    {
      "name": "NovaWurks",
      "logo": "novawurks",
      "ratio": 1.86,
      "desc": "Novel small satellite technologies enabling new capabilities for commercial operations in space.",
      "sector": "Industrial & Advanced Manufacturing",
      "tag": "",
      "url": "https://www.novawurks.com/"
    },
    {
      "name": "Entocycle",
      "logo": "entocycle",
      "ratio": 5.26,
      "desc": "Automation and scale-up technology for insect farming.",
      "sector": "Industrial & Advanced Manufacturing",
      "tag": "",
      "url": "https://entocycle.com/"
    },
    {
      "name": "Rebellyous",
      "logo": "rebellyous",
      "ratio": 3.11,
      "desc": "Manufacturing technology to make plant-based meat affordable, delicious, and accessible.",
      "sector": "Industrial & Advanced Manufacturing",
      "tag": "",
      "url": "https://www.rebellyous.com/"
    },
    {
      "name": "Epoch Biodesign",
      "logo": "epoch-biodesign",
      "ratio": 4.22,
      "desc": "A protein discovery platform to make engineering biology fast, cheap, and predictable.",
      "sector": "Industrial & Advanced Manufacturing",
      "tag": "",
      "url": "https://www.epochbiodesign.com/"
    },
    {
      "name": "Ruby Bio",
      "logo": "ruby-bio",
      "ratio": 4.91,
      "desc": "Proprietary yeast-based biosurfactants to catalyze the shift to sustainable manufacturing.",
      "sector": "Industrial & Advanced Manufacturing",
      "tag": "",
      "url": "https://www.rubybio.com/"
    },
    {
      "name": "Phasic Energy",
      "logo": "phasic-energy-trim",
      "ratio": 7.5,
      "desc": "Advanced heat exchangers engineered for the world's most demanding thermal environments.",
      "sector": "Energy & AI Infrastructure",
      "tag": "",
      "url": "https://www.phasic.ai/"
    },
    {
      "name": "Noda",
      "logo": "noda",
      "ratio": 4.66,
      "desc": "Machine learning tools to make buildings smarter — quickly, affordably, and securely.",
      "sector": "Energy & AI Infrastructure",
      "tag": "",
      "url": "https://noda.ai/"
    },
    {
      "name": "Fork & Good",
      "logo": "fork-and-good",
      "ratio": 3.02,
      "desc": "Scaling cultivated meat production to deliver affordable, sustainable pork at scale.",
      "sector": "Healthcare & Applied Bio",
      "tag": "",
      "url": "https://forkandgood.com/"
    },
    {
      "name": "Orbillion",
      "logo": "orbillion",
      "ratio": 1.95,
      "desc": "The only truly scalable cell-cultured premium beef — delicious and ultra-sustainable.",
      "sector": "Healthcare & Applied Bio",
      "tag": "Exit",
      "url": "https://www.greenqueen.com.hk/fork-and-good-orbillion-bio-acquisition-lab-grown-cultivated-meat/"
    },
    {
      "name": "Liferaft",
      "logo": "liferaft",
      "ratio": 8.6,
      "desc": "Enabling farmers to capture carbon cost-effectively, without sacrificing cropland, via biochar.",
      "sector": "Industrial & Advanced Manufacturing",
      "tag": "",
      "url": "https://liferaft.cc/"
    },
    {
      "name": "Concert Bio",
      "logo": "concert-bio",
      "ratio": 4.96,
      "desc": "The first-ever biostimulant in soilless agriculture.",
      "sector": "Healthcare & Applied Bio",
      "tag": "",
      "url": "https://www.concert.bio/"
    },
    {
      "name": "BettaF!sh",
      "logo": "bettafish",
      "ratio": 3.56,
      "desc": "The first company developing 100% plant-based tuna alternatives, made with proteins from the sea.",
      "sector": "Healthcare & Applied Bio",
      "tag": "Exit",
      "url": "http://www.betterfish.de/"
    },
    {
      "name": "DIG Labs",
      "logo": "dig-labs",
      "ratio": 0.87,
      "desc": "Creating the future of individualized pet health tech.",
      "sector": "Healthcare & Applied Bio",
      "tag": "Exit",
      "url": "https://www.prnewswire.com/news-releases/fresh-dog-food-company-ollie-announces-acquisition-of-ai-powered-diagnostic-company-dig-labs-and-rollout-of-new-foodback-loop-to-continue-elevating-health-services-302266881.html"
    },
    {
      "name": "Yuri",
      "logo": "yuri",
      "ratio": 2.35,
      "desc": "Unlocking the benefits of microgravity by providing labs and factories in space.",
      "sector": "Aerospace, Defense & Critical Materials",
      "tag": "",
      "url": "https://www.yurigravity.com/"
    },
    {
      "name": "Radian Aerospace",
      "logo": "radian-aerospace",
      "ratio": 2.3,
      "desc": "Next-generation aerospace vehicles for a fully reusable space plane.",
      "sector": "Aerospace, Defense & Critical Materials",
      "tag": "",
      "url": "https://www.radianaerospace.com/"
    },
    {
      "name": "Gravitics",
      "logo": "gravitics",
      "ratio": 1.97,
      "desc": "Developing the first space outpost with artificial gravity capabilities.",
      "sector": "Aerospace, Defense & Critical Materials",
      "tag": "",
      "url": "https://www.gravitics.com/"
    },
    {
      "name": "Terrion",
      "logo": "terrion",
      "ratio": 5.62,
      "desc": "Fully domestic synthetic graphite from American anthracite, made with patented lower-temperature chemistry.",
      "short": "American Graphite. Breakthrough Chemistry.",
      "sector": "Aerospace, Defense & Critical Materials",
      "tag": "",
      "url": "https://www.terrion.io/"
    },
    {
      "name": "BIOS Health",
      "logo": "bios-health",
      "ratio": 3.19,
      "desc": "Improving people's quality of life with neural engineering.",
      "sector": "Healthcare & Applied Bio",
      "tag": "",
      "url": "https://www.bios.health/"
    },
    {
      "name": "Wizard",
      "logo": "wizard",
      "ratio": 4.97,
      "desc": "Drug-free allergy and nasal care with proprietary Nasalbiome technology.",
      "sector": "Healthcare & Applied Bio",
      "tag": "",
      "url": "https://wizardwellness.com/"
    },
    {
      "name": "Violet",
      "logo": "violet",
      "ratio": 3.29,
      "desc": "The healthcare industry's first cultural competency credentialing system.",
      "sector": "Healthcare & Applied Bio",
      "tag": "",
      "url": "https://www.joinviolet.com/"
    },
    {
      "name": "Atum Works",
      "logo": "",
      "desc": "Building the world's first scalable 3D lithography foundry.",
      "sector": "Industrial & Advanced Manufacturing",
      "tag": "",
      "url": "https://atum.works/"
    },
    {
      "name": "HelixNano",
      "logo": "helixnano",
      "ratio": 2.05,
      "desc": "Synthetic biology to develop mRNA therapeutics for the world's most deadly cancers and diseases.",
      "sector": "Healthcare & Applied Bio",
      "tag": "",
      "url": "https://www.helixnano.com/"
    },
    {
      "name": "Apothékary",
      "logo": "apothekary",
      "ratio": 1.25,
      "desc": "The pharmacy of the future — natural alternatives to quick-fix pharmaceuticals.",
      "sector": "Healthcare & Applied Bio",
      "tag": "",
      "url": "https://apothekary.co"
    },
    {
      "name": "Elysium Health",
      "logo": "elysium-health",
      "ratio": 7.55,
      "desc": "Science-backed consumer longevity products.",
      "sector": "Healthcare & Applied Bio",
      "tag": "",
      "url": "https://www.elysiumhealth.com"
    },
    {
      "name": "Everna",
      "logo": "everna",
      "ratio": 2.54,
      "desc": "Stop age from causing disease.",
      "sector": "Healthcare & Applied Bio",
      "tag": "",
      "url": "https://www.everna.com/"
    },
    {
      "name": "SimpliFed",
      "logo": "simplifed",
      "ratio": 4.58,
      "desc": "A comprehensive feeding solution for new parents.",
      "sector": "Healthcare & Applied Bio",
      "tag": "",
      "url": "https://www.simplifed.com/"
    },
    {
      "name": "Pragma Biosciences",
      "logo": "pragma-bio",
      "ratio": 3.98,
      "desc": "Mapping the gut microbiome for better medicines.",
      "sector": "Healthcare & Applied Bio",
      "tag": "",
      "url": "http://www.vastbiome.com/"
    },
    {
      "name": "Brave Health",
      "logo": "brave-health",
      "ratio": 12.98,
      "desc": "The leading behavioral telehealth platform built to serve underserved Medicare and Medicaid populations.",
      "sector": "Healthcare & Applied Bio",
      "tag": "",
      "url": "https://bebravehealth.com/"
    },
    {
      "name": "Pangea Botanica",
      "logo": "pangea-bio",
      "ratio": 2.97,
      "desc": "Accelerated drug discovery and development, powered by nature.",
      "sector": "Healthcare & Applied Bio",
      "tag": "",
      "url": "https://www.pangeabotanica.com/"
    },
    {
      "name": "coding.bio",
      "logo": "coding-bio",
      "ratio": 4.52,
      "desc": "Best-in-class cell therapies, built through automation and computation.",
      "sector": "Healthcare & Applied Bio",
      "tag": "",
      "url": "https://coding.bio/"
    },
    {
      "name": "mDisrupt",
      "logo": "mdisrupt",
      "ratio": 1.23,
      "desc": "A trusted healthcare expert marketplace matching experts with clients seeking specific expertise.",
      "sector": "Healthcare & Applied Bio",
      "tag": "",
      "url": "https://mdisrupt.com/"
    },
    {
      "name": "Summer Health",
      "logo": "summer-health",
      "ratio": 10.17,
      "desc": "Comprehensive pediatric care, just a text away.",
      "sector": "Healthcare & Applied Bio",
      "tag": "Exit",
      "url": "https://www.summerhealth.com/"
    },
    {
      "name": "SPARK Neuro",
      "logo": "spark-neuro",
      "ratio": 2.33,
      "desc": "Revolutionizing brain measurement for better clinical care and therapeutic discovery.",
      "sector": "Healthcare & Applied Bio",
      "tag": "",
      "url": "https://sparkneuro.com"
    },
    {
      "name": "Arogga",
      "logo": "arogga",
      "ratio": 2.87,
      "desc": "Convenient and affordable access to everyday medicines for the people of Bangladesh.",
      "sector": "Healthcare & Applied Bio",
      "tag": "",
      "url": "https://www.arogga.com/"
    },
    {
      "name": "InGel",
      "logo": "ingel",
      "ratio": 2.04,
      "desc": "An engineered cell therapy platform to treat retinal degeneration.",
      "sector": "Healthcare & Applied Bio",
      "tag": "",
      "url": "https://www.ingeltx.com/"
    },
    {
      "name": "Laguna Biosciences",
      "logo": "laguna-bio",
      "ratio": 3.54,
      "desc": "An innovative immunotherapy platform addressing the limitations of traditional CAR-T therapies.",
      "sector": "Healthcare & Applied Bio",
      "tag": "",
      "url": "https://www.lagunabio.com/"
    },
    {
      "name": "Lyric",
      "logo": "lyric-bio",
      "ratio": 3.1,
      "desc": "Tissue-engineered bioreactors producing donor-independent human biologics at scale.",
      "sector": "Healthcare & Applied Bio",
      "tag": "",
      "url": "https://www.lyricbio.com/"
    },
    {
      "name": "Red Queen Bio",
      "logo": "red-queen-bio",
      "ratio": 1.35,
      "desc": "Scalable biological defenses to match the growing risks associated with AI capabilities.",
      "sector": "Healthcare & Applied Bio",
      "tag": "",
      "url": "https://www.redqueen.bio/"
    },
    {
      "name": "Eterna Regeneratives",
      "logo": "eterna",
      "ratio": 1.93,
      "desc": "Regenerative biomaterials that use keratin to repair tooth enamel and bone.",
      "sector": "Healthcare & Applied Bio",
      "tag": "",
      "url": "https://eternaregeneratives.co"
    },
    {
      "name": "Speak_",
      "logo": "speak",
      "ratio": 1.0,
      "desc": "A video interview platform that helps recruiters find real, qualified candidates fast.",
      "sector": "",
      "tag": "",
      "url": "https://speak.careers"
    },
    {
      "name": "Lopay",
      "logo": "lopay",
      "ratio": 2.68,
      "desc": "A payment app and point-of-sale system that lets small businesses take card payments for less.",
      "sector": "",
      "tag": "",
      "url": "https://lopay.com"
    },
    {
      "name": "Qloo",
      "logo": "qloo",
      "ratio": 2.29,
      "desc": "AI that predicts consumer taste across music, film, food, and travel.",
      "sector": "",
      "tag": "",
      "url": "https://www.qloo.com"
    },
    {
      "name": "SNAFU",
      "logo": "snafu",
      "ratio": 2.58,
      "desc": "Data-driven growth capital and marketing for music artists, labels, and distributors.",
      "sector": "",
      "tag": "",
      "url": "https://snafurecords.com"
    },
    {
      "name": "Ellevest",
      "logo": "ellevest",
      "ratio": 4.53,
      "desc": "Wealth management and financial planning built for women.",
      "sector": "",
      "tag": "",
      "url": "https://www.ellevest.com"
    }
  ],
  "team": [
    {
      "name": "Nick Shekerdemian",
      "role": "Founding Partner",
      "photo": "nick.jpg",
      "bio": [
        "Founder, Headstart (exit) — Y Combinator S17",
        "Thiel Fellow",
        "60+ Angel Investments"
      ]
    },
    {
      "name": "Gina Shekerdemian",
      "role": "Founding Partner",
      "photo": "gina.jpg",
      "bio": [
        "Director, BlackRock",
        "Forbes 30 Under 30",
        "Yale University Advisory Board"
      ]
    },
    {
      "name": "Cat Middleton",
      "role": "General Partner",
      "photo": "cat-2.jpg",
      "bio": [
        "Partner, Primary Venture Partners",
        "Early Stage Software Operator",
        "Member, All Raise"
      ]
    },
    {
      "name": "Nicole Seligman",
      "role": "Executive in Residence",
      "photo": "nicole.jpg",
      "url": "https://en.wikipedia.org/wiki/Nicole_Seligman",
      "linkLabel": "Wikipedia",
      "bio": [
        "Board Member, OpenAI and Intuitive Machines",
        "Former Board Member, WPP and Paramount",
        "President, Sony Corporation of America"
      ]
    },
    {
      "name": "Stephanie Sarelakos",
      "role": "Partner",
      "photo": "steph-2.jpeg",
      "bio": [
        "Founding Member, Walmart eCommerce Incubator",
        "Senior Manager, Jet.com",
        "Financial Markets Advisory, BlackRock"
      ]
    },
    {
      "name": "Chris Ghadban",
      "role": "Principal",
      "photo": "chris.jpeg",
      "bio": [
        "Principal, Alix Ventures",
        "Strategy & Innovation, AstraZeneca",
        "MS, Bioengineering, Tufts University"
      ]
    },
    {
      "name": "Pete Ondishin",
      "role": "Chief Financial Officer",
      "photo": "pete.jpeg",
      "bio": [
        "CFO, Kingstown Capital",
        "Assistant Controller, Atlantic Investment Management",
        "Assurance Senior Associate, PwC"
      ]
    },
    {
      "name": "Luke Lloyd-Davies",
      "role": "Chairman",
      "photo": "lld.jpeg",
      "bio": [
        "Chief Growth Officer, Sela",
        "Managing Director, Sir Elton John and David Furnish's Global Private Office",
        "COO, Rocket Entertainment Group"
      ]
    },
    {
      "name": "Elliot Richmond",
      "role": "Senior Advisor",
      "photo": "elliot.jpeg",
      "bio": [
        "Partner, Moelis & Co",
        "Director, Investment Banking, Merrill Lynch",
        "70+ Angel Investments"
      ]
    }
  ],
  "partners": [
    {
      "name": "Andrew Trader",
      "bio": "5x founder ($13B in exits) incl. Zynga, Coremetrics, Madison Reed · Head of Platform, Bullpen Capital",
      "url": "https://www.linkedin.com/in/andrewtrader/"
    },
    {
      "name": "Jamie Cox",
      "bio": "Co-Founder & Chief Strategy Officer, Fluidstack · Thiel Fellow · Multi-Time Founder",
      "url": "https://www.linkedin.com/company/fluidstack"
    },
    {
      "name": "Ariana Thacker",
      "bio": "Founder, MoldCo · Founding Partner, Conscience VC · Investor, Rhapsody Venture Partners",
      "url": "https://www.linkedin.com/in/arianadthacker/"
    },
    {
      "name": "Dr. James Gillespie",
      "bio": "Chief Health Officer, Emoja · Co-founder, Center for Healthcare Innovation · Senior Advisor, Stanford & Yale Schools of Medicine",
      "url": "https://www.linkedin.com/in/jamesjgillespie/"
    },
    {
      "name": "Erica Dorfman",
      "bio": "CFO, Brex · Former Head of Global Financial Products, Brex · Former Head of Finance & Operations, Tally Technologies · Co-Head of Capital Markets, SoFi",
      "url": "https://www.linkedin.com/in/erica-dorfman-4034b717/"
    },
    {
      "name": "Seanna Thompson",
      "bio": "Senior Medical Director, Mount Sinai · Adjunct Professor, NYU · Senior Regional OBGYN Director, Mayo Clinic",
      "url": "https://www.linkedin.com/in/seannathompsonmd/"
    },
    {
      "name": "Evan Segal",
      "bio": "GP, 412 Ventures · Former CFO, US Department of Agriculture",
      "url": "https://www.linkedin.com/in/evanjsegal/"
    },
    {
      "name": "Sanjiv Sanghavi",
      "bio": "Co-founder & CEO, Texture · Former co-founder, ClassPass (acq. Mindbody)",
      "url": "https://www.linkedin.com/in/sanjivsanghavi/"
    },
    {
      "name": "Pradeep Bandaru",
      "bio": "Head of Platforms & AI Workflows, Sanofi · Former Data Scientist, Palantir Technologies",
      "url": "https://www.linkedin.com/search/results/people/?keywords=Pradeep%20Bandaru%20Sanofi"
    }
  ],
  "points": [
    {
      "label": "Reindustrialization",
      "body": "Nearly $2T in announced US manufacturing investment is rebuilding the factory base, and the supplier ecosystem underneath it has to be rebuilt to match."
    },
    {
      "label": "Healthcare under pressure",
      "body": "Healthcare can no longer run on more people and more patents. $200-300B in drug revenue expires by 2030, and the country will be short 187,000 physicians to replace it."
    },
    {
      "label": "Capital gap",
      "body": "87.5% of the $412.7B deployed in H1 2026 went to checks of $100M or more — late and crowded. Fewer investors want to write the first check, especially into the hard stuff."
    }
  ],
  "pointsSources": "IndustrialSage Manufacturing Investment Tracker, Aug 2026 · PharmaVoice/Evaluate patent cliff analysis, 2026 · HRSA physician shortage projections, 2026 · PitchBook-NVCA Venture Monitor, Q2 2026.",
  "stats": [
    {
      "value": "$47.4B",
      "label": "Poured into physical AI and deeptech in H1 2026, up 80% year-over-year"
    },
    {
      "value": "$9.1B",
      "label": "Raised by biotech venture rounds in H1 2026, the strongest half since 2022"
    },
    {
      "value": "$40.9B",
      "label": "In biopharma M&A in Q1 2026 alone, including seven $1B+ deals in 12 days"
    },
    {
      "value": "5",
      "label": "Deep tech and energy companies raised $1B+ in 2026 listings, including Cerebras Systems, Quantinuum, Fervo Energy and TVC portfolio company X-Energy"
    }
  ],
  "statsSources": "Crunchbase News, H1 2026 · BioPharma Dive venture tracker, H1 2026 · J.P. Morgan/DealForma via BioPharma Dive, Q1 2026 · Company IPO pricing announcements, 2026.",
  "industries": [
    {
      "num": "01",
      "icon": "factory",
      "title": "Industrial & Advanced Manufacturing",
      "body": "AI-powered machines are stepping in to fill a 2.1 million worker shortage, helping bring manufacturing home.",
      "companies": [
        "Orbem",
        "Mach",
        "Cocoon Carbon"
      ]
    },
    {
      "num": "02",
      "icon": "server",
      "title": "Energy & AI Infrastructure",
      "body": "AI racks now pull over 100kW each. Air cooling maxes out at 40. The grid can't build power fast enough to make up the difference.",
      "companies": [
        "X-Energy",
        "Fluidstack",
        "Universal Quantum",
        "Phasic Energy"
      ]
    },
    {
      "num": "03",
      "icon": "dna",
      "title": "Healthcare & Applied Bio",
      "body": "Every part of the system is short-staffed at once — physicians, nurses, and the pipelines meant to replace expiring drugs. Software and AI are the only lever that scales faster than hiring ever could.",
      "companies": [
        "Unnatural Products",
        "Red Queen Bio",
        "Life Biosciences",
        "coding.bio",
        "HelixNano"
      ]
    },
    {
      "num": "04",
      "icon": "shield",
      "title": "Aerospace, Defense & Critical Materials",
      "body": "Re-establishing the materials, supply chains, and launch capacity lost to decades of outsourcing will be the defining industrial project of the next ten years.",
      "companies": [
        "Axiom Space",
        "Terrion",
        "Gravitics"
      ]
    }
  ],
  "principles": [
    {
      "num": "01",
      "title": "We invest before it becomes consensus.",
      "short": "By the time a category is obvious, the price already reflects it. We write the first or second institutional check into markets that are old, regulated, and physical.",
      "body": "We write the first or second institutional check into companies whose markets are old, regulated, and physical — the ones that take longer to underwrite than a consumer app. By the time a category is obvious, the price already reflects it. Being early only pays if you are willing to be alone in the position.",
      "proof": "Pre-seed to Series A · collaborative initial check"
    },
    {
      "num": "02",
      "title": "We diagnose before we prescribe.",
      "short": "Platform programs solve for the average company, and no company is average. We work out the two or three things that decide your next eighteen months, and deploy a dedicated deal team against it.",
      "body": "Platform programs solve for the average company, and no company is average. We work out which two or three things will actually determine your next eighteen months, then put named people against each one — and stay out of the way everywhere else.",
      "proof": "A support plan per company, revisited regularly"
    },
    {
      "num": "03",
      "title": "We double down on milestones, not time.",
      "longTitle": "We double down based on milestones, not time.",
      "short": "Follow-on capital is reserved against evidence, not the calendar and not the momentum of someone else's round.",
      "body": "Follow-on capital is reserved against evidence, not the calendar and not the momentum of someone else's round. That means we can move fast when a company earns it — and say so plainly when it hasn't.",
      "proof": "Reserves committed against milestones"
    },
    {
      "num": "04",
      "title": "We stay selective on purpose.",
      "short": "Fewer than two new investments per investor a year is the point — it buys the attention to know your business at the level of detail where help is actually useful.",
      "body": "Fewer than two new investments per investment professional a year is a constraint we impose on ourselves. It's what lets us know which customer is stalling and why, which hire is the real bottleneck, and which number in the model is doing all the work. When we take a board seat, we take it seriously — we're in the room between meetings, not just at them. Investors carrying thirty positions can only give you the average answer.",
      "proof": "Fewer than two new deals per investor, per year"
    }
  ],
  "supports": [
    {
      "num": "01",
      "title": "People",
      "body": "The hires that shape the company, not just fill the org chart."
    },
    {
      "num": "02",
      "title": "Customers",
      "body": "Go-to market guidance and access to key customers."
    },
    {
      "num": "03",
      "title": "Risk",
      "body": "Finding what breaks the thesis before the market finds it."
    },
    {
      "num": "04",
      "title": "Capital",
      "body": "Getting to the next round on your terms, not the market's."
    }
  ],
  "quotes": [
    {
      "quote": "Your strategy advice, rolodex access and late-night encouragement have been critical to Gravitics' success.",
      "name": "Colin Doughan",
      "role": "Co-Founder & CEO, Gravitics",
      "logo": "gravitics",
      "ratio": 1.97,
      "photo": "/assets/founders/colin.jpeg"
    },
    {
      "quote": "We value the combination of experience, strategic thinking and pragmatism.",
      "name": "Pedro Gómez",
      "role": "Co-Founder & CEO, Orbem",
      "logo": "orbem",
      "ratio": 5.47,
      "photo": "/assets/founders/pedro.jpeg"
    },
    {
      "quote": "TVC got the market, but they got the engineering too — and that's rare. They're the partner you text for guidance long before the board meeting starts.",
      "name": "Augie Smith",
      "role": "Founder & CEO, Phasic Energy",
      "logo": "phasic-energy-trim",
      "ratio": 7.5,
      "photo": "/assets/founders/augie.jpeg"
    }
  ],
  "steps": [
    {
      "when": "Week 0",
      "title": "First Conversation",
      "body": "Whoever knows your space takes the call — often a partner, sometimes the specialist closest to the science. You leave knowing whether we are a fit."
    },
    {
      "when": "Week 1",
      "title": "Deep Dive",
      "body": "Not a pass through the data room. We work to understand the business properly — where the real risk sits, and which parts of it we are willing to underwrite — with the experts from our network in the room."
    },
    {
      "when": "Week 2",
      "title": "Investment Committee",
      "body": "IC runs with the whole team — not for consensus, but so everyone who will work with you has real exposure to the business. We lean in on why this works, or out on how it breaks. You get the argument in writing."
    },
    {
      "when": "Week 3",
      "title": "Decision",
      "body": "A yes with terms, or a no with reasons. Either way you get the work we did."
    }
  ],
  "homeNews": [
    {
      "source": "Forbes",
      "img": "/assets/news/general-partners.jpg",
      "title": "Pharma partner turned buyer hands The Venture Collective an early exit",
      "body": "Eight months after TVC led Unnatural Products' $45M Series B, argenx agreed to buy the biotech for $550M upfront and up to $1.15B in total.",
      "url": "https://www.forbes.com/sites/geristengel/2026/12/07/pharma-partner-turned-buyer-hands-the-venture-collective-an-early-exit/"
    },
    {
      "source": "TS2",
      "img": "/assets/news/xenergy-nasdaq.jpg",
      "title": "X-Energy's $1B IPO puts nuclear back in the AI spotlight",
      "body": "The Amazon-backed SMR company priced well above its initial range on Nasdaq as investors chase data-center energy demand.",
      "url": "https://ts2.tech/en/amazon-backed-x-energys-1-billion-ipo-puts-nuclear-power-back-in-the-ai-spotlight/"
    },
    {
      "source": "Life Biosciences",
      "img": "/assets/news/lifebio.jpg",
      "title": "First patient dosed in Phase 1 trial of ER-100",
      "body": "Life Biosciences began dosing in its Phase 1 study of ER-100 for optic neuropathies — the first partial-reprogramming therapy to reach the clinic.",
      "url": "https://www.lifebiosciences.com/life-biosciences-announces-first-patient-dosed-in-phase-1-trial-of-er-100-for-optic-neuropathies/"
    }
  ],
  // ICYMI page: the big story at the top. When a new one replaces it, move the old one into "news" below.
  "lead": {
    "source": "Forbes",
    "date": "Dec 2026",
    "img": "/assets/news/general-partners.jpg",
    "title": "Pharma partner turned buyer hands The Venture Collective an early exit",
    "body": "Eight months after TVC led Unnatural Products' $45M Series B, argenx agreed to buy the biotech for $550M upfront and up to $1.15B in total.",
    "url": "https://www.forbes.com/sites/geristengel/2026/12/07/pharma-partner-turned-buyer-hands-the-venture-collective-an-early-exit/"
  },
  "news": [
    {
      "date": "Sep 2026",
      "source": "Sky News",
      "title": "Early Deliveroo backer invests in tooth enamel regeneration startup",
      "body": "Hoxton Ventures co-leads a $4M seed round for Eterna Regeneratives, a King's College London spinout regrowing tooth enamel, with The Venture Collective also backing.",
      "url": "https://news.sky.com/story/early-deliveroo-backer-invests-in-tooth-enamel-regeneration-startup-13588463"
    },
    {
      "date": "Aug 2026",
      "source": "TS2",
      "title": "Amazon-backed X-Energy's $1 billion IPO puts nuclear power back in the AI spotlight",
      "body": "X-Energy raised roughly $1 billion in its Nasdaq IPO under the ticker XE, pricing well above its initial range.",
      "url": "https://ts2.tech/en/amazon-backed-x-energys-1-billion-ipo-puts-nuclear-power-back-in-the-ai-spotlight/"
    },
    {
      "date": "Aug 2026",
      "source": "WSJ Pro",
      "title": "Emerging venture managers have a secret weapon: co-investing with LPs",
      "body": "How newer venture firms are bringing their own investors into deals alongside them.",
      "url": "https://www.wsj.com/pro/venture-capital/emerging-venture-managers-have-a-secret-weapon-co-investing-with-lps-009e4acd"
    },
    {
      "date": "Jun 2026",
      "source": "Life Biosciences",
      "title": "First patient dosed in Phase 1 trial of ER-100",
      "body": "Dosing began in the Phase 1 study of ER-100 for optic neuropathies.",
      "url": "https://www.lifebiosciences.com/life-biosciences-announces-first-patient-dosed-in-phase-1-trial-of-er-100-for-optic-neuropathies/"
    },
    {
      "date": "May 2026",
      "source": "BeautyMatter",
      "title": "Once bitten: Mimikai bug repellent takes on DEET",
      "body": "Mimikai launches the first new EPA-approved insect repellent ingredient in 25 years, derived from wild tomatoes and as effective as DEET.",
      "url": "https://beautymatter.com/articles/mimikai-bug-repellent-takes-on-deet"
    },
    {
      "date": "May 2026",
      "source": "Axiom Space",
      "title": "Axiom advances the first commercial space station",
      "body": "Building toward the world's first commercial successor to the ISS.",
      "url": "https://www.axiomspace.com/"
    },
    {
      "date": "Apr 2026",
      "source": "Bloomberg",
      "title": "Fluidstack in talks to raise $1B at an $18B valuation",
      "body": "Jane Street and Situational Awareness are in talks to co-lead a round more than doubling Fluidstack's valuation in months.",
      "url": "https://www.bloomberg.com/news/articles/2026-04-14/jane-street-in-talks-to-back-fluidstack-at-18-billion-valuation"
    },
    {
      "date": "Apr 2026",
      "source": "Axios",
      "title": "SimpliFed raises $10.8M oversubscribed Series A",
      "body": "Betting virtual care can fill the gaps in maternal health as OB shortages intensify.",
      "url": "https://www.axios.com/pro/health-tech-deals/2026/04/06/simplifed-virtual-maternal-care"
    },
    {
      "date": "Apr 2026",
      "source": "Via Satellite",
      "title": "Gravitics wins Space Force STRATFI contract",
      "body": "Up to $60M to flight-demonstrate its Orbital Carrier architecture with the U.S. Space Force.",
      "url": "https://www.satellitetoday.com/government-military/2026/04/03/gravitics-receives-strategic-funding-increase-from-spacewerx/"
    },
    {
      "date": "Apr 2026",
      "source": "Universal Quantum",
      "title": "Scaling toward a million-qubit machine",
      "body": "A modular trapped-ion architecture targeting fault-tolerant scale.",
      "url": "https://universalquantum.com/"
    },
    {
      "date": "Mar 2026",
      "source": "LinkedIn",
      "title": "TVC named a 2026 Power100 Asset Manager",
      "body": "Blueprint Capital Advisors recognized The Venture Collective among its 2026 Power100 Asset Managers honorees.",
      "url": "https://www.linkedin.com/feed/update/urn:li:activity:7437842675678199808"
    },
    {
      "date": "Feb 2026",
      "source": "Orbem",
      "title": "AI-powered MRI moves into industrial scale",
      "body": "Fast, accurate, accessible imaging beyond the clinic.",
      "url": "https://orbem.ai/"
    },
    {
      "date": "Jan 2026",
      "source": "Wonderbelly",
      "title": "Wonderbelly acquired by Procter & Gamble",
      "body": "Better-for-you gut health products join P&G's consumer health portfolio.",
      "url": "https://wonderbelly.com/"
    },
    {
      "date": "Dec 2025",
      "source": "Reuters",
      "title": "Red Queen Bio raises $15M seed led by OpenAI",
      "body": "Backing an AI biosecurity company building defenses against AI-enabled biological threats.",
      "url": "https://www.goodwinlaw.com/en/news-and-events/news/2025/12/announcements-lifesciences-goodwin-advises-red-queen-bio"
    },
    {
      "date": "Feb 2025",
      "source": "Summer Health",
      "title": "Caraway Health acquired by Summer Health",
      "body": "Caraway's Gen Z care platform joins Summer Health's pediatric offering to extend care into early adulthood.",
      "url": "https://bhbusiness.com/2025/02/11/pediatric-provider-summer-health-acquires-gen-z-health-platform-caraway/"
    },
    {
      "date": "Mar 2024",
      "source": "CNBC",
      "title": "TVC's Nicole Seligman joins OpenAI's board",
      "body": "The former Sony EVP and global general counsel joins as Sam Altman rejoins the board.",
      "url": "https://www.cnbc.com/2024/03/08/sam-altman-rejoins-openai-board-company-adds-three-new-members.html"
    }
  ],
  "links": {
    "linkedin": "https://www.linkedin.com/company/hellotvc",
    "medium": "https://medium.com/@helloTVC",
    "email": "hello@theventurecollective.com"
  }
};

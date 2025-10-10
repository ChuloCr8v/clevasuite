"use client";

import Trust from "./components/scrapper/Trust";
import Benefits from "./components/scrapper/Benefits";
import CTA from "./components/scrapper/CTA";
// import Demo from "./components/scrapper/Demo";
import FAQ from "./components/scrapper/FAQ";
import HowItWoks from "./components/scrapper/HowItWoks";
import Pricing from "./components/scrapper/Pricing";
import ProofOfWork from "./components/scrapper/ProofOfWork";
import Statistics from "./components/scrapper/Statistics";
import Testimonials from "./components/scrapper/Testimonials";
import UseCases from "./components/scrapper/UseCases";
import Hero from "./components/scrapper/Hero";
// import Demo from "./components/scrapper/Demo";

// const products = [
//   {
//     title: "Amazon Data Extractor",
//     description:
//       "Extract product details, reviews, and pricing data from Amazon with ease. Ideal for market research and analytics.",
//     icon: "🛍️",
//     link: "scrapper",
//     gradient: "from-orange-500 via-amber-500 to-yellow-500",
//   },
//   {
//     title: "Developer Tools",
//     description:
//       "A growing suite of dev-focused utilities like JSON formatters, URL encoders, and API response testers.",
//     icon: "💻",
//     link: "/tools/dev-tools",
//     gradient: "from-purple-500 via-violet-500 to-pink-500",
//   },
//   {
//     title: "Video to Voice",
//     description:
//       "Convert videos into crystal-clear audio instantly. Extract voiceovers for podcasts, reels, and shorts in one click.",
//     icon: "🎙️",
//     link: "/tools/video-to-voice",
//     gradient: "from-pink-500 via-red-500 to-yellow-500",
//   },
//   {
//     title: "Auto Captions",
//     description:
//       "Generate accurate captions and subtitles in seconds using AI — perfect for YouTubers and content creators.",
//     icon: "💬",
//     link: "/tools/auto-captions",
//     gradient: "from-cyan-500 via-blue-500 to-indigo-500",
//   },
//   {
//     title: "Text to Podcast",
//     description:
//       "Turn written blogs or articles into full podcast episodes using realistic AI voices.",
//     icon: "🎧",
//     link: "/tools/text-to-podcast",
//     gradient: "from-green-400 via-emerald-500 to-teal-500",
//   },

//   {
//     title: "Developer Tools",
//     description:
//       "A growing suite of dev-focused utilities like JSON formatters, URL encoders, and API response testers.",
//     icon: "💻",
//     link: "/tools/dev-tools",
//     gradient: "from-purple-500 via-violet-500 to-pink-500",
//   },
// ];

export default function HomePage() {
  return (
    <main className="min-h-screen dark:to-black dark:text-gray-100 relative overflow-hidden">
      <Hero />
      <Trust />
      <Statistics />
      <Benefits />
      <UseCases />
      <HowItWoks />
      {/* <Demo /> */}
      <ProofOfWork />
      <Pricing />
      <Testimonials />
      <FAQ />
      <CTA />
    </main>
  );
}

// export default function HomePage() {
//   return (
//     <main className="min-h-screen dark:to-black dark:text-gray-100 relative overflow-hidden">
//       {/* Hero Section */}

//       <Hero
//         title={
//           <>
//             Power Your Workflow <br />
//             with AI Tools
//           </>
//         }
//         subtitle={
//           "Smart tools to help creators, developers, and businesses save time and grow faster, all in one platform."
//         }
//         // secondaryText={"Explore Tools"}
//         // secondaryLink={"/"}
//         primaryLink={"/#tools"}
//         primaryText={"Get Started"}
//         heroImg={"/hero-vid.gif"}
//       />

//       {/* Product Grid */}
//       <section
//         id="tools"
//         className="py-20 place-self-center px-6 max-w-6xl md:mx-6 relative z-10 border rounded-3xl border-gray-200 dark:border-gray-600 bg-white dark:bg-background"
//       >
//         <h2 className="text-4xl font-bold text-center mb-10">
//           Explore Our Tools
//         </h2>

//         <ProductSummaryCard data={products} />
//       </section>
//     </main>
//   );
// }

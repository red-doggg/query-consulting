import Image from "next/image";

function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0f]/80 backdrop-blur-xl border-b border-white/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg overflow-hidden shadow-lg shadow-orange-500/25 group-hover:shadow-orange-500/40 transition-shadow">
              <Image
                src="/logo-icon.png"
                alt="The Query"
                width={32}
                height={32}
                className="w-full h-full object-cover"
              />
            </div>
            <span className="font-semibold text-xl text-white">The Query</span>
          </a>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#services" className="text-zinc-400 hover:text-white transition-colors">
              Services
            </a>
            <a href="#process" className="text-zinc-400 hover:text-white transition-colors">
              Process
            </a>
            <a href="#about" className="text-zinc-400 hover:text-white transition-colors">
              About
            </a>
            <a href="#faq" className="text-zinc-400 hover:text-white transition-colors">
              FAQ
            </a>
          </nav>
          <a
            href="#book"
            className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-400 hover:to-orange-500 text-white px-4 py-2 rounded-lg font-medium transition-all hover:shadow-lg hover:shadow-orange-500/25 hover:-translate-y-0.5"
          >
            Book a Call
          </a>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/5 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg overflow-hidden shadow-lg shadow-orange-500/25 group-hover:shadow-orange-500/40 transition-shadow">
              <Image
                src="/logo-icon.png"
                alt="The Query"
                width={32}
                height={32}
                className="w-full h-full object-cover"
              />
            </div>
            <span className="font-semibold text-xl text-white">The Query</span>
          </a>
          <div className="flex items-center gap-6 text-zinc-500">
            <a href="#services" className="hover:text-white transition-colors">
              Services
            </a>
            <a href="#about" className="hover:text-white transition-colors">
              About
            </a>
            <a href="mailto:hello@thequerydata.com" className="hover:text-white transition-colors">
              Contact
            </a>
          </div>
        </div>
        <div className="border-t border-white/5 mt-8 pt-8 text-center text-zinc-600 text-sm">
          <p>&copy; {new Date().getFullYear()} The Query Data. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

function DashboardMockup() {
  return (
    <div className="relative">
      <div className="absolute -inset-4 bg-orange-500/20 rounded-3xl blur-2xl pointer-events-none" />
      <div className="relative bg-gradient-to-b from-zinc-800/90 to-zinc-900/90 rounded-2xl p-4 shadow-2xl border border-white/10 backdrop-blur-sm">
        <div className="flex items-center gap-2 mb-4 pb-3 border-b border-white/5">
          <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
          <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
          <span className="ml-3 text-zinc-500 text-xs font-medium">Executive Dashboard</span>
          <div className="ml-auto flex items-center gap-1">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            <span className="text-green-500 text-xs">Live</span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 mb-3">
          <div className="bg-zinc-900/50 rounded-lg p-2.5 border border-white/5">
            <div className="text-zinc-500 text-xs mb-1">Revenue</div>
            <div className="text-white font-bold text-lg">$847K</div>
            <div className="text-green-500 text-xs flex items-center gap-1">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
              </svg>
              +12.5%
            </div>
          </div>
          <div className="bg-zinc-900/50 rounded-lg p-2.5 border border-white/5">
            <div className="text-zinc-500 text-xs mb-1">Customers</div>
            <div className="text-white font-bold text-lg">2,847</div>
            <div className="text-green-500 text-xs flex items-center gap-1">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
              </svg>
              +8.2%
            </div>
          </div>
          <div className="bg-zinc-900/50 rounded-lg p-2.5 border border-white/5">
            <div className="text-zinc-500 text-xs mb-1">Avg Order</div>
            <div className="text-white font-bold text-lg">$297</div>
            <div className="text-orange-500 text-xs flex items-center gap-1">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
              </svg>
              +0.3%
            </div>
          </div>
        </div>

        <div className="bg-zinc-900/50 rounded-lg p-3 border border-white/5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-zinc-400 text-xs font-medium">Revenue vs. Target</span>
            <div className="flex gap-3 text-xs">
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                <span className="text-zinc-500">Actual</span>
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 bg-zinc-600 rounded-full"></span>
                <span className="text-zinc-500">Target</span>
              </span>
            </div>
          </div>

          <svg viewBox="0 0 280 100" className="w-full h-24">
            <line x1="0" y1="25" x2="280" y2="25" stroke="#27272a" strokeWidth="1" />
            <line x1="0" y1="50" x2="280" y2="50" stroke="#27272a" strokeWidth="1" />
            <line x1="0" y1="75" x2="280" y2="75" stroke="#27272a" strokeWidth="1" />
            <rect x="10" y="55" width="20" height="40" fill="#f97316" rx="2" className="opacity-80" />
            <rect x="50" y="45" width="20" height="50" fill="#f97316" rx="2" className="opacity-80" />
            <rect x="90" y="35" width="20" height="60" fill="#f97316" rx="2" className="opacity-80" />
            <rect x="130" y="40" width="20" height="55" fill="#f97316" rx="2" className="opacity-80" />
            <rect x="170" y="25" width="20" height="70" fill="#f97316" rx="2" className="opacity-80" />
            <rect x="210" y="20" width="20" height="75" fill="#f97316" rx="2" className="opacity-90" />
            <rect x="250" y="15" width="20" height="80" fill="#f97316" rx="2" />
            <path d="M 20 50 L 60 48 L 100 45 L 140 42 L 180 38 L 220 35 L 260 30" fill="none" stroke="#52525b" strokeWidth="2" strokeDasharray="4 2" />
            <path d="M 20 55 L 60 45 L 100 35 L 140 40 L 180 25 L 220 20 L 260 15" fill="none" stroke="#fb923c" strokeWidth="2" />
            <circle cx="20" cy="55" r="3" fill="#fb923c" />
            <circle cx="60" cy="45" r="3" fill="#fb923c" />
            <circle cx="100" cy="35" r="3" fill="#fb923c" />
            <circle cx="140" cy="40" r="3" fill="#fb923c" />
            <circle cx="180" cy="25" r="3" fill="#fb923c" />
            <circle cx="220" cy="20" r="3" fill="#fb923c" />
            <circle cx="260" cy="15" r="4" fill="#f97316" stroke="#fff" strokeWidth="1" />
          </svg>

          <div className="flex justify-between text-zinc-600 text-xs mt-1 px-1">
            <span>Jun</span>
            <span>Jul</span>
            <span>Aug</span>
            <span>Sep</span>
            <span>Oct</span>
            <span>Nov</span>
            <span>Dec</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 mt-3">
          <div className="bg-zinc-900/50 rounded-lg p-2 border border-white/5">
            <div className="flex items-center justify-between">
              <span className="text-zinc-500 text-xs">Conversion</span>
              <span className="text-white text-sm font-semibold">4.2%</span>
            </div>
            <div className="mt-1 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
              <div className="h-full w-[70%] bg-gradient-to-r from-orange-500 to-orange-400 rounded-full"></div>
            </div>
          </div>
          <div className="bg-zinc-900/50 rounded-lg p-2 border border-white/5">
            <div className="flex items-center justify-between">
              <span className="text-zinc-500 text-xs">Goal Progress</span>
              <span className="text-white text-sm font-semibold">87%</span>
            </div>
            <div className="mt-1 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
              <div className="h-full w-[87%] bg-gradient-to-r from-green-500 to-green-400 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>

      <div className="hidden sm:block absolute -bottom-3 -left-3 bg-zinc-800/90 rounded-xl p-2.5 border border-white/10 shadow-xl">
        <div className="text-lg font-bold text-white">+24%</div>
        <div className="text-xs text-zinc-500">vs last quarter</div>
      </div>
      <div className="hidden sm:block absolute -top-2 -right-2 bg-zinc-800/90 rounded-xl p-2.5 border border-white/10 shadow-xl">
        <div className="flex items-center gap-1">
          <span className="w-2 h-2 bg-green-500 rounded-full"></span>
          <span className="text-green-500 text-xs font-medium">On Track</span>
        </div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="relative pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-orange-500/10 via-transparent to-transparent pointer-events-none" />
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-orange-500/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 rounded-full px-4 py-1.5 mb-6 backdrop-blur-sm">
              <span className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></span>
              <span className="text-orange-400 text-sm font-medium">Analytics Consulting</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-5xl font-bold text-white leading-tight mb-6">
              You&apos;re Flying Blind.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-400">
                You Don&apos;t Have to Be.
              </span>
            </h1>
            <p className="text-xl text-zinc-400 mb-8 leading-relaxed">
              We build executive dashboards, customer analytics, and the infrastructure to make your business actually data-driven.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#book"
                className="group relative bg-gradient-to-r from-orange-500 to-orange-600 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all hover:shadow-xl hover:shadow-orange-500/30 hover:-translate-y-1 text-center"
              >
                <span className="relative z-10">Book a Discovery Call</span>
                <div className="absolute inset-0 bg-gradient-to-r from-orange-400 to-orange-500 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
              <a
                href="#services"
                className="bg-white/5 hover:bg-white/10 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all border border-white/10 hover:border-white/20 hover:-translate-y-1 text-center"
              >
                See How We Help
              </a>
            </div>
          </div>

          <div className="mt-8 lg:mt-0">
            <DashboardMockup />
          </div>
        </div>
      </div>
    </section>
  );
}

function SoundFamiliar() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-zinc-900/30">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-8 text-center">
          Sound familiar?
        </h2>

        <div className="space-y-6 text-lg text-zinc-400">
          <p>
            You ask a question about your business and wait days for an answer. Or you get a number and you&apos;re not sure you trust it.
          </p>
          <p>
            Your dashboards exist, but nobody really uses them. Reports are scattered across a dozen tools. Your team is busy, but you&apos;re not sure the analytics are actually driving decisions.
          </p>
          <p>
            You know you should be testing things. Optimizing. Making decisions based on evidence. But it&apos;s not happening.
          </p>
          <p className="text-white">
            You have data. You&apos;re just not getting enough from it.
          </p>
        </div>

        <p className="text-xl text-orange-400 font-semibold text-center mt-8">
          That&apos;s what we fix.
        </p>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            How we can help
          </h2>
          <p className="text-xl text-zinc-400">
            Flexible engagement models&mdash;from one-off projects to ongoing partnership.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-zinc-900/50 rounded-2xl p-8 border border-white/5 hover:border-orange-500/20 transition-colors">
            <h3 className="text-2xl font-bold text-white mb-2">See Your Business Clearly</h3>
            <p className="text-orange-400 font-medium mb-4">Executive Dashboards</p>
            <p className="text-zinc-400">
              You&apos;re squinting through cluttered dashboards that don&apos;t tell you what you need to know. We build executive dashboards that are simple, complete, and actually get used. One view. Full pulse on your business.
            </p>
          </div>

          <div className="bg-zinc-900/50 rounded-2xl p-8 border border-white/5 hover:border-orange-500/20 transition-colors">
            <h3 className="text-2xl font-bold text-white mb-2">Become Actually Data-Driven</h3>
            <p className="text-orange-400 font-medium mb-4">Stop guessing. Start testing.</p>
            <p className="text-zinc-400">
              Everyone says they&apos;re data-driven. Mostly that means dashboards nobody looks at. Being actually data-driven means running experiments, testing assumptions, and making decisions based on evidence.
            </p>
          </div>

          <div className="bg-zinc-900/50 rounded-2xl p-8 border border-white/5 hover:border-orange-500/20 transition-colors">
            <h3 className="text-2xl font-bold text-white mb-2">Revenue & Customer Analytics</h3>
            <p className="text-orange-400 font-medium mb-4">Understand your customers and your revenue.</p>
            <p className="text-zinc-400">
              Your payment data is a goldmine&mdash;but it&apos;s stuck in Stripe or scattered across systems. Churn, LTV, cohorts, revenue trends&mdash;we build the analytics to unlock it.
            </p>
          </div>

          <div className="bg-zinc-900/50 rounded-2xl p-8 border border-white/5 hover:border-orange-500/20 transition-colors">
            <h3 className="text-2xl font-bold text-white mb-2">Not Sure Where to Start?</h3>
            <p className="text-orange-400 font-medium mb-4">Let&apos;s figure it out together.</p>
            <p className="text-zinc-400">
              Something&apos;s not working. You&apos;re not sure if it&apos;s tools, process, or people. We&apos;ll help you figure it out&mdash;assess where you are, find the quick wins, and build a roadmap.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Process() {
  const steps = [
    {
      number: "01",
      title: "Discovery Call",
      description: "We talk. We understand your challenges, goals, and current setup. No pitch, just listening.",
    },
    {
      number: "02",
      title: "Proposal & Scope",
      description: "We put together a clear proposal\u2014what we\u2019ll do, timeline, deliverables, and pricing. No surprises.",
    },
    {
      number: "03",
      title: "Execute & Deliver",
      description: "We do the work, keeping you in the loop with regular updates. Working deliverables throughout\u2014not a big reveal at the end.",
    },
    {
      number: "04",
      title: "Handoff & Support",
      description: "Full documentation and knowledge transfer. Your team owns it. We can stick around for ongoing support or hand you the keys.",
    },
  ];

  return (
    <section id="process" className="py-20 px-4 sm:px-6 lg:px-8 bg-zinc-900/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            How it works
          </h2>
          <p className="text-xl text-zinc-400">
            A straightforward process designed to get you results quickly.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="bg-zinc-900/30 rounded-2xl p-6 border border-white/5 hover:border-orange-500/20 transition-all duration-300 h-full">
                <span className="text-4xl font-bold text-orange-500 mb-4 block">{step.number}</span>
                <h3 className="text-xl font-semibold text-white mb-2">{step.title}</h3>
                <p className="text-zinc-400 text-sm">{step.description}</p>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-3 transform -translate-y-1/2">
                  <svg className="w-6 h-6 text-zinc-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutUs() {
  const team = [
    {
      name: "Alex Chen",
      initials: "AC",
      role: "Co-founder",
      bio: "10+ years in data analytics and engineering. Previously led analytics at high-growth startups and built data infrastructure through Series C. Obsessed with turning messy data into clear decisions.",
    },
    {
      name: "Jordan Martinez",
      initials: "JM",
      role: "Co-founder",
      bio: "12+ years across data science, analytics, and BI. Has built everything from executive dashboards to full experimentation platforms. Believes most companies are sitting on insights they don\u2019t know they have.",
    },
  ];

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Who we are
          </h2>
          <p className="text-xl text-orange-400 font-medium mb-6">
            Your partners, not your vendors.
          </p>
          <div className="text-lg text-zinc-400 max-w-3xl mx-auto space-y-4">
            <p>
              We&apos;re not a big agency that hands you off to junior analysts. We&apos;re a small team of senior data practitioners who&apos;ve spent years in the trenches&mdash;building analytics infrastructure, creating dashboards executives actually use, and helping companies become genuinely data-driven.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {team.map((person, index) => (
            <div key={index} className="bg-zinc-900/50 rounded-2xl p-8 border border-white/5">
              <div className="flex items-start gap-6">
                <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-orange-500/20 to-amber-500/20 border border-orange-500/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl font-bold text-orange-400">{person.initials}</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-1">{person.name}</h3>
                  <p className="text-orange-400 font-medium mb-3">{person.role}</p>
                  <p className="text-zinc-400">{person.bio}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-3 gap-8">
          {[
            { value: "10+", label: "Years experience" },
            { value: "50+", label: "Projects delivered" },
            { value: "\u221E", label: "Queries written" },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-zinc-500 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BookCall() {
  return (
    <section id="book" className="py-20 px-4 sm:px-6 lg:px-8 bg-zinc-900/30">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
          Let&apos;s Figure Out What You Need
        </h2>
        <p className="text-lg text-zinc-400 mb-4 max-w-2xl mx-auto">
          We&apos;re not going to pitch you on a specific service. We&apos;ll have a conversation about what&apos;s actually going on and give you honest advice&mdash;even if that advice is &quot;you don&apos;t need us.&quot;
        </p>
        <p className="text-zinc-500 mb-8">
          Book a free, no-pressure 30-minute call.
        </p>

        <a
          href="mailto:hello@thequerydata.com"
          className="group relative inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 to-orange-600 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all hover:shadow-xl hover:shadow-orange-500/30 hover:-translate-y-1"
        >
          <span className="relative z-10">Get in Touch</span>
          <svg className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
          <div className="absolute inset-0 bg-gradient-to-r from-orange-400 to-orange-500 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity" />
        </a>
      </div>
    </section>
  );
}

function FAQ() {
  const faqs = [
    {
      question: "What types of companies do you work with?",
      answer: "Startups to mid-size companies\u2014typically 10 to 500 employees. The common thread: they have data and aren\u2019t getting enough value from it.",
    },
    {
      question: "How much does consulting cost?",
      answer: "Depends on scope. Small projects start around $2,500. Larger engagements are priced based on the work involved. We\u2019ll give you a clear quote after our discovery call.",
    },
    {
      question: "Do you do ongoing work or just projects?",
      answer: "Both. Some clients need a one-time build. Others want ongoing support and optimization. We\u2019ll figure out what makes sense for you.",
    },
    {
      question: "What tools do you work with?",
      answer: "We\u2019re tool-agnostic. Deep experience with BigQuery, dbt, Looker, and Python. Also work with Snowflake, Tableau, Power BI, and most modern data stack tools.",
    },
    {
      question: "How quickly can you start?",
      answer: "Usually within 1\u20132 weeks. Faster if it\u2019s urgent.",
    },
  ];

  return (
    <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Common questions
          </h2>
        </div>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-zinc-900/30 rounded-2xl p-6 border border-white/5 hover:border-orange-500/20 transition-all duration-300">
              <h3 className="text-lg font-semibold text-white mb-2">{faq.question}</h3>
              <p className="text-zinc-400">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-zinc-900/30">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
          Ready to get more from your data?
        </h2>
        <p className="text-xl text-zinc-400 mb-8">
          Let&apos;s have a conversation about what&apos;s not working and how to fix it.
        </p>
        <a
          href="#book"
          className="group relative inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 to-orange-600 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all hover:shadow-xl hover:shadow-orange-500/30 hover:-translate-y-1"
        >
          <span className="relative z-10">Book a Call</span>
          <svg className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
          <div className="absolute inset-0 bg-gradient-to-r from-orange-400 to-orange-500 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity" />
        </a>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      <Header />
      <main>
        <Hero />
        <SoundFamiliar />
        <Services />
        <Process />
        <AboutUs />
        <Stats />
        <BookCall />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}

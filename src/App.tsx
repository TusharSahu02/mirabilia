import { useEffect, useRef, useState } from "react";

function useScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? scrollTop / docHeight : 0);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return progress;
}

function useInView(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
        }
      },
      { threshold }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isInView };
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-black/80 backdrop-blur-xl border-b border-white/10"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        <a href="#" className="text-2xl font-serif font-bold text-white tracking-tight">
          Mirabilia
        </a>
        <div className="hidden md:flex items-center gap-8">
          {["About", "Works", "Process", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm text-white/70 hover:text-accent transition-colors duration-300 tracking-wide uppercase"
            >
              {item}
            </a>
          ))}
        </div>
        <button className="px-5 py-2.5 bg-accent text-primary text-sm font-semibold rounded-full hover:bg-accent/90 transition-all duration-300 hover:scale-105">
          Get in Touch
        </button>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-primary">
      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-3xl" />
      </div>

      {/* Grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-8">
          <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
          <span className="text-sm text-white/70">Crafting Digital Wonders</span>
        </div>

        <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-serif font-bold text-white leading-[0.9] tracking-tight mb-8">
          <span className="block">Where</span>
          <span className="block text-accent italic">Wonder</span>
          <span className="block">Meets Design</span>
        </h1>

        <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-12 leading-relaxed">
          We create extraordinary digital experiences that captivate, inspire, and
          transform the way people interact with the web.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#works"
            className="px-8 py-4 bg-accent text-primary font-semibold rounded-full hover:bg-accent/90 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-accent/20"
          >
            Explore Our Work
          </a>
          <a
            href="#about"
            className="px-8 py-4 border border-white/20 text-white font-medium rounded-full hover:bg-white/5 transition-all duration-300"
          >
            Learn More
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-xs text-white/40 uppercase tracking-widest">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-accent to-transparent animate-pulse" />
      </div>
    </section>
  );
}

function About() {
  const { ref, isInView } = useInView(0.2);

  return (
    <section id="about" className="relative py-32 bg-primary overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div ref={ref} className="max-w-7xl mx-auto px-6">
        <div
          className={`grid md:grid-cols-2 gap-16 items-center transition-all duration-1000 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div>
            <span className="text-accent text-sm uppercase tracking-widest font-medium">
              About Us
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mt-4 mb-6 leading-tight">
              We turn ideas into{" "}
              <span className="text-accent italic">miracles</span>
            </h2>
            <p className="text-white/60 text-lg leading-relaxed mb-6">
              Mirabilia is a creative studio dedicated to pushing the boundaries of
              digital design. We believe every pixel should tell a story, every
              interaction should spark joy, and every project should be a masterpiece.
            </p>
            <p className="text-white/60 text-lg leading-relaxed">
              Our team of designers, developers, and dreamers work together to create
              experiences that leave lasting impressions.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { number: "150+", label: "Projects Delivered" },
              { number: "50+", label: "Happy Clients" },
              { number: "8+", label: "Years Experience" },
              { number: "12", label: "Team Members" },
            ].map((stat, i) => (
              <div
                key={stat.label}
                className="p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm hover:border-accent/30 transition-all duration-300"
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="text-3xl font-bold text-accent mb-1">{stat.number}</div>
                <div className="text-sm text-white/50">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Works() {
  const { ref, isInView } = useInView(0.1);

  const projects = [
    {
      title: "Ethereal",
      category: "Brand Identity",
      color: "from-purple-500/20 to-pink-500/20",
    },
    {
      title: "Nexus",
      category: "Web Application",
      color: "from-blue-500/20 to-cyan-500/20",
    },
    {
      title: "Aurora",
      category: "Mobile App",
      color: "from-accent/20 to-orange-500/20",
    },
    {
      title: "Zenith",
      category: "E-Commerce",
      color: "from-green-500/20 to-emerald-500/20",
    },
  ];

  return (
    <section id="works" className="relative py-32 bg-primary">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        <div
          ref={ref}
          className={`text-center mb-16 transition-all duration-1000 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <span className="text-accent text-sm uppercase tracking-widest font-medium">
            Selected Works
          </span>
          <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mt-4">
            Our Latest <span className="text-accent italic">Creations</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <div
              key={project.title}
              className={`group relative aspect-[4/3] rounded-3xl overflow-hidden border border-white/10 cursor-pointer transition-all duration-700 hover:border-accent/30 hover:scale-[1.02] ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${project.color}`} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

              {/* Decorative elements */}
              <div className="absolute top-8 right-8 w-20 h-20 border border-white/10 rounded-full group-hover:scale-150 group-hover:border-accent/30 transition-all duration-700" />
              <div className="absolute bottom-16 left-8 w-12 h-12 border border-white/10 rounded-lg rotate-45 group-hover:rotate-90 group-hover:border-accent/30 transition-all duration-700" />

              <div className="absolute bottom-0 left-0 right-0 p-8">
                <span className="text-accent text-sm uppercase tracking-wider">
                  {project.category}
                </span>
                <h3 className="text-3xl font-serif font-bold text-white mt-2 group-hover:text-accent transition-colors duration-300">
                  {project.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  const { ref, isInView } = useInView(0.1);

  const steps = [
    {
      num: "01",
      title: "Discover",
      desc: "We dive deep into understanding your vision, goals, and audience to craft the perfect strategy.",
    },
    {
      num: "02",
      title: "Design",
      desc: "Our designers create stunning visuals that align with your brand and captivate your audience.",
    },
    {
      num: "03",
      title: "Develop",
      desc: "We bring designs to life with clean, performant code and smooth interactions.",
    },
    {
      num: "04",
      title: "Deliver",
      desc: "Launch with confidence — we ensure everything is polished, tested, and ready to shine.",
    },
  ];

  return (
    <section id="process" className="relative py-32 bg-primary">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        <div
          ref={ref}
          className={`text-center mb-20 transition-all duration-1000 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <span className="text-accent text-sm uppercase tracking-widest font-medium">
            Our Process
          </span>
          <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mt-4">
            How We <span className="text-accent italic">Work</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <div
              key={step.num}
              className={`group p-8 rounded-3xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.05] hover:border-accent/30 transition-all duration-700 ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              <span className="text-5xl font-bold text-accent/20 group-hover:text-accent/40 transition-colors duration-300">
                {step.num}
              </span>
              <h3 className="text-xl font-semibold text-white mt-4 mb-3">{step.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const { ref, isInView } = useInView(0.2);

  return (
    <section id="contact" className="relative py-32 bg-primary">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div
        ref={ref}
        className={`max-w-4xl mx-auto px-6 text-center transition-all duration-1000 ${
          isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <span className="text-accent text-sm uppercase tracking-widest font-medium">
          Get in Touch
        </span>
        <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mt-4 mb-6">
          Let's Create Something{" "}
          <span className="text-accent italic">Extraordinary</span>
        </h2>
        <p className="text-white/60 text-lg max-w-2xl mx-auto mb-12">
          Ready to bring your vision to life? We'd love to hear about your project
          and explore how we can work together.
        </p>

        <a
          href="mailto:hello@mirabilia.studio"
          className="inline-flex items-center gap-3 px-10 py-5 bg-accent text-primary font-semibold rounded-full text-lg hover:bg-accent/90 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-accent/20"
        >
          <span>Start a Project</span>
          <svg
            className="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="relative py-12 bg-primary border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-2xl font-serif font-bold text-white">Mirabilia</div>
          <div className="flex items-center gap-6">
            {["Twitter", "Instagram", "Dribbble", "GitHub"].map((social) => (
              <a
                key={social}
                href="#"
                className="text-sm text-white/50 hover:text-accent transition-colors duration-300"
              >
                {social}
              </a>
            ))}
          </div>
          <p className="text-sm text-white/30">
            © 2026 Mirabilia. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

function ScrollProgress() {
  const progress = useScrollProgress();

  return (
    <div className="fixed top-0 left-0 right-0 z-[100] h-[2px]">
      <div
        className="h-full bg-accent transition-all duration-150"
        style={{ width: `${progress * 100}%` }}
      />
    </div>
  );
}

export default function App() {
  return (
    <div className="bg-primary min-h-screen">
      <ScrollProgress />
      <Navbar />
      <Hero />
      <About />
      <Works />
      <Process />
      <Contact />
      <Footer />
    </div>
  );
}

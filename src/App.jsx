const features = [
  {
    title: "UV Protection",
    description:
      "Polarized UV400 lenses keep your pup comfortable during beach walks, sunny road trips, and every park lap in between.",
    accent: "from-emerald-200 via-lime-100 to-white",
  },
  {
    title: "Comfort First",
    description:
      "Soft touch frames and adjustable straps are designed to sit gently on different snouts without slipping out of place.",
    accent: "from-teal-200 via-emerald-100 to-white",
  },
  {
    title: "Photo-Ready Style",
    description:
      "The bold silhouette turns ordinary outings into compliment magnets, with a look that feels playful instead of costume-y.",
    accent: "from-lime-200 via-green-100 to-white",
  },
];

const gallery = [
  {
    title: "Beach Vibes",
    image:
      "https://images.unsplash.com/photo-1748974872987-2d7ffd4d2cc3?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Fashion Forward",
    image:
      "https://images.unsplash.com/photo-1767101493829-4d7184c4dbfa?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Golden Hour",
    image:
      "https://images.unsplash.com/photo-1719695290178-48f2a20338a5?auto=format&fit=crop&w=900&q=80",
  },
];

const testimonials = [
  {
    quote:
      "Max usually hates accessories, but these stay put and somehow make him look even more smug in photos.",
    name: "Sarah Johnson",
    detail: "Max's mom",
  },
  {
    quote:
      "The fit feels thoughtful, not gimmicky. Bella wore them on a full afternoon walk and never tried to shake them off.",
    name: "Mike Chen",
    detail: "Bella's dad",
  },
  {
    quote:
      "People stop us constantly to ask where Luna's shades came from. They feel premium, but still fun.",
    name: "Emma Wilson",
    detail: "Luna's mom",
  },
];

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
];

function Badge({ children }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/75 px-4 py-2 text-sm font-semibold tracking-[0.18em] text-stone-700 uppercase shadow-sm shadow-orange-100/60 backdrop-blur">
      <span className="h-2 w-2 rounded-full bg-emerald-500" />
      {children}
    </span>
  );
}

function SectionHeading({ eyebrow, title, body, align = "center" }) {
  const alignment =
    align === "left" ? "items-start text-left" : "items-center text-center";

  return (
    <div className={`mx-auto flex max-w-2xl flex-col gap-4 ${alignment}`}>
      <p className="font-sans text-xs font-bold tracking-[0.28em] text-emerald-700 uppercase">
        {eyebrow}
      </p>
      <h2 className="font-display text-4xl leading-none text-stone-900 sm:text-5xl">
        {title}
      </h2>
      <p className="text-base leading-7 text-stone-600 sm:text-lg">{body}</p>
    </div>
  );
}

function App() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(160,235,193,0.45),_transparent_35%),radial-gradient(circle_at_top_right,_rgba(175,237,208,0.32),_transparent_30%),linear-gradient(180deg,_#f5fff8_0%,_#fbfffc_45%,_#eefaf2_100%)] text-stone-900">
      <div className="pointer-events-none fixed inset-x-0 top-0 z-0 h-64 bg-[linear-gradient(180deg,rgba(37,99,64,0.1),transparent)]" />

      <header className="relative z-10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-6 sm:px-8 lg:px-10">
          <a href="#" className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-stone-950 text-xl text-white shadow-lg shadow-emerald-200/70">
              😎
            </div>
            <div>
              <p className="font-display text-2xl leading-none text-stone-950">
                Cool Paws
              </p>
              <p className="mt-1 text-xs font-semibold tracking-[0.22em] text-stone-500 uppercase">
                Dog Sunglasses
              </p>
            </div>
          </a>

          <nav className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-semibold text-stone-600 transition hover:text-stone-950"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#shop"
              className="rounded-full bg-stone-950 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-stone-800"
            >
              Shop Now
            </a>
          </nav>
        </div>
      </header>

      <main className="relative z-10">
        <section className="mx-auto grid max-w-7xl gap-14 px-5 pb-20 pt-8 sm:px-8 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:px-10 lg:pb-28">
          <div className="flex flex-col items-start gap-8">
            <Badge>Park-ready protection</Badge>
            <div className="space-y-6">
              <h1 className="max-w-3xl font-display text-5xl leading-[0.95] text-stone-950 sm:text-6xl lg:text-7xl">
                Your dog deserves
                <span className="block bg-[linear-gradient(135deg,#166534_0%,#10b981_42%,#84cc16_100%)] bg-clip-text text-transparent">
                  to look this cool.
                </span>
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-stone-600 sm:text-xl">
                Premium sunglasses designed for stylish pups. UV protection,
                soft-fit comfort, and a look that turns every sidewalk into a
                photo set.
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <a
                id="shop"
                href="#gallery"
                className="rounded-full bg-stone-950 px-7 py-4 text-center text-sm font-semibold tracking-wide text-white transition hover:-translate-y-0.5 hover:bg-stone-800"
              >
                Shop Collection
              </a>
              <a
                href="#features"
                className="rounded-full border border-stone-300 bg-white/80 px-7 py-4 text-center text-sm font-semibold tracking-wide text-stone-800 transition hover:-translate-y-0.5 hover:border-emerald-300 hover:bg-emerald-50"
              >
                Learn More
              </a>
            </div>

            <div className="grid gap-6 sm:grid-cols-3">
              <div>
                <p className="font-display text-4xl text-stone-950">10k+</p>
                <p className="mt-2 text-sm leading-6 text-stone-600">
                  stylish pups already spotted in Cool Paws
                </p>
              </div>
              <div>
                <p className="font-display text-4xl text-stone-950">UV400</p>
                <p className="mt-2 text-sm leading-6 text-stone-600">
                  lens protection for bright days and camera flashes
                </p>
              </div>
              <div>
                <p className="font-display text-4xl text-stone-950">4.9</p>
                <p className="mt-2 text-sm leading-6 text-stone-600">
                  average rating from pet parents who love a dramatic entrance
                </p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-8 -top-8 h-32 w-32 rounded-full bg-emerald-300/40 blur-3xl" />
            <div className="absolute -bottom-8 right-0 h-40 w-40 rounded-full bg-lime-300/35 blur-3xl" />

            <div className="relative overflow-hidden rounded-[2rem] border border-white/70 bg-white/60 p-3 shadow-[0_30px_90px_rgba(40,84,52,0.18)] backdrop-blur">
              <div className="relative overflow-hidden rounded-[1.6rem] bg-[linear-gradient(160deg,#dff8e7_0%,#f4fff7_50%,#e3f7dd_100%)]">
                <img
                  src="https://images.unsplash.com/photo-1661340583744-6d9e843aa363?auto=format&fit=crop&w=1200&q=80"
                  alt="Dog wearing sunglasses"
                  className="aspect-[4/4.35] w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-[linear-gradient(180deg,transparent,rgba(34,24,20,0.8))] p-6 text-white">
                  <p className="text-xs font-semibold tracking-[0.24em] uppercase text-emerald-200">
                    Signature drop
                  </p>
                  <div className="mt-3 flex items-end justify-between gap-4">
                    <div>
                      <p className="font-display text-3xl">Sunset Frames</p>
                      <p className="mt-2 max-w-xs text-sm leading-6 text-white/80">
                        Built for bright afternoons, compliments, and the most
                        photogenic dog park lap of the day.
                      </p>
                    </div>
                    <div className="rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-semibold">
                      From $28
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="features"
          className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10"
        >
          <SectionHeading
            eyebrow="Why Dogs Love Them"
            title="A playful product page with real comfort behind the look."
            body="The design stays bright and lighthearted, but every detail points back to a practical fit for daily walks, weekend trips, and camera-happy pet parents."
          />

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {features.map((feature) => (
              <article
                key={feature.title}
                className="group overflow-hidden rounded-[2rem] border border-white/70 bg-white/85 shadow-[0_24px_70px_rgba(48,95,60,0.09)] transition hover:-translate-y-1 hover:shadow-[0_28px_80px_rgba(48,95,60,0.14)]"
              >
                <div
                  className={`h-40 bg-gradient-to-br ${feature.accent} p-6`}
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/85 text-2xl shadow-sm">
                    ✦
                  </div>
                </div>
                <div className="space-y-4 p-7">
                  <h3 className="font-display text-3xl leading-tight text-stone-950">
                    {feature.title}
                  </h3>
                  <p className="text-base leading-7 text-stone-600">
                    {feature.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          id="gallery"
          className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10"
        >
          <SectionHeading
            eyebrow="Cool Pups Gallery"
            title="The vibe stays glossy, sunlit, and unmistakably over-the-top."
            body="These cards keep the Figma Make spirit intact: bright color, rounded imagery, and just enough attitude to sell the fantasy."
          />

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {gallery.map((item) => (
              <article
                key={item.title}
                className="group relative overflow-hidden rounded-[2rem] border border-white/70 bg-stone-950 shadow-[0_25px_80px_rgba(33,22,18,0.2)]"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="aspect-[0.92] w-full object-cover transition duration-500 group-hover:scale-105 group-hover:rotate-1"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent,rgba(19,13,10,0.82))]" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
            <p className="text-xs font-semibold tracking-[0.24em] uppercase text-emerald-200">
                    Gallery pick
                  </p>
                  <p className="mt-3 font-display text-3xl">{item.title}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          id="reviews"
          className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10"
        >
          <SectionHeading
            eyebrow="What Pet Parents Say"
            title="Testimonials that keep the page warm, human, and a little bit smug."
            body="The content is still static, but the layout gives it enough personality to feel like a finished marketing page rather than a placeholder section."
          />

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {testimonials.map((item, index) => (
              <article
                key={item.name}
                className="rounded-[2rem] border border-emerald-100 bg-[linear-gradient(180deg,rgba(255,255,255,0.95),rgba(242,252,245,0.95))] p-7 shadow-[0_24px_60px_rgba(69,112,82,0.08)]"
              >
                <div className="mb-6 flex gap-2 text-emerald-600">
                  {Array.from({ length: 5 }).map((_, star) => (
                    <span key={star}>★</span>
                  ))}
                </div>
                <p className="text-lg leading-8 text-stone-700">
                  “{item.quote}”
                </p>
                <div className="mt-8 flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[linear-gradient(135deg,#166534,#10b981)] font-semibold text-white">
                    {index + 1}
                  </div>
                  <div>
                    <p className="font-semibold text-stone-950">{item.name}</p>
                    <p className="text-sm text-stone-500">{item.detail}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10">
          <div className="overflow-hidden rounded-[2.5rem] bg-[linear-gradient(135deg,#102117_0%,#1f4d31_28%,#2f855a_72%,#84cc16_100%)] px-6 py-12 text-white shadow-[0_35px_110px_rgba(40,82,49,0.28)] sm:px-10 lg:px-14 lg:py-16">
            <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
              <div className="space-y-6">
                <p className="text-xs font-semibold tracking-[0.28em] uppercase text-orange-100/80">
                  Ready For The Drop
                </p>
                <h2 className="max-w-3xl font-display text-4xl leading-none sm:text-5xl lg:text-6xl">
                  Make your pup the coolest one in every group photo.
                </h2>
                <p className="max-w-2xl text-base leading-8 text-white/82 sm:text-lg">
                  Keep the call-to-action bold and polished: one strong headline,
                  two simple buttons, and a visual finish that feels close to
                  the Make comp.
                </p>
              </div>
              <div className="flex flex-col gap-4 sm:flex-row lg:justify-end">
                <a
                  href="#shop"
                  className="rounded-full bg-white px-7 py-4 text-center text-sm font-semibold tracking-wide text-stone-950 transition hover:-translate-y-0.5 hover:bg-emerald-50"
                >
                  Shop Now
                </a>
                <a
                  href="#features"
                  className="rounded-full border border-white/35 bg-white/10 px-7 py-4 text-center text-sm font-semibold tracking-wide text-white transition hover:-translate-y-0.5 hover:bg-white/16"
                >
                  View Sizes
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-stone-200/70 bg-white/70">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 py-10 sm:px-8 lg:flex-row lg:items-end lg:justify-between lg:px-10">
          <div className="max-w-xl">
            <p className="font-display text-3xl text-stone-950">Cool Paws</p>
            <p className="mt-3 text-sm leading-7 text-stone-600">
              A bright single-page landing experience inspired by the Figma Make
              design and rebuilt as a lean React app.
            </p>
          </div>

          <div className="flex flex-wrap gap-6 text-sm font-semibold text-stone-500">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="hover:text-stone-900">
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;

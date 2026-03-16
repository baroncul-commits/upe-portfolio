export default function Page() {
  const projects = [
    {
      title: "Diagnosis of COVID-19 with Sound Frequencies (iAnalyze)",
      period: "2021 – 2023",
      description:
        "Proposed an AI-supported software concept, collected and processed sound-frequency data, and contributed to the development of an application intended for public use, including implementation at school.",
      stack: ["Artificial Intelligence", "Data Processing", "Research"],
    },
    {
      title: "Nanosensors Based on Lignocellulosic Materials",
      period: "2023 – 2024",
      description:
        "Worked on biomaterials and nanotechnology research related to lignocellulosic bionanosensors and contributed to a published paper as the fourth author.",
      stack: ["Research", "Biomaterials", "Nanotechnology"],
    },
    {
      title: "AI-Supported Wound Dressing Project",
      period: "2022 – 2023",
      description:
        "Contributed to developing an AI-supported wound dressing by recording measurements, processing data, and testing various dressings in an experimental setting.",
      stack: ["Artificial Intelligence", "Data Analysis", "Experimental Testing"],
    },
    {
      title: "CERN Beamline for Schools Competition",
      period: "2023 – 2024",
      description:
        "Investigated the possible defects caused by pion and proton particles on semiconductors and contributed to a proposal submitted for the CERN Beamline for Schools Competition.",
      stack: ["Physics Research", "Semiconductors", "Team Project"],
    },
  ];

  const skills = [
    "Python",
    "Java",
    "Machine Learning",
    "Artificial Intelligence",
    "Research",
    "Data Analysis",
    "Problem Solving",
    "Team Collaboration",
  ];

  const highlights = [
    "Boston University freshman majoring in Computer Engineering",
    "Planning to pursue a concentration in Machine Learning",
    "Proficient in Python and Java",
    "Interested in AI, software development, and robotics",
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/10 via-indigo-500/20 to-transparent" />
        <div className="relative mx-auto max-w-6xl px-6 py-24 md:px-10 lg:px-12">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <p className="mb-4 inline-block rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-1 text-sm text-cyan-200">
                UPE Portfolio
              </p>

              <h1 className="text-4xl font-bold leading-tight md:text-6xl">
                Bartu Öncül
              </h1>

              <p className="mt-4 text-xl text-cyan-100">
                Computer Engineering Student at Boston University
              </p>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                I am a freshman majoring in Computer Engineering with a strong
                interest in machine learning and software development. I plan to
                pursue a concentration in Machine Learning to further deepen my
                knowledge and technical skills in this field. I am proficient in
                Python and Java; I first developed my foundation in Java through
                AP Computer Science A in high school and later expanded my
                programming experience by learning Python at Boston University.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#projects"
                  className="rounded-2xl bg-white px-6 py-3 font-medium text-slate-950 shadow-lg transition hover:scale-[1.02]"
                >
                  View Projects
                </a>
                <a
                  href="#contact"
                  className="rounded-2xl border border-white/20 px-6 py-3 font-medium text-white transition hover:bg-white/5"
                >
                  Contact
                </a>
              </div>
            </div>

            <div className="grid gap-4">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
                <p className="text-sm uppercase tracking-[0.2em] text-cyan-200">
                  About Me
                </p>
                <h2 className="mt-3 text-2xl font-semibold">
                  Early-stage engineer with strong academic direction
                </h2>
                <p className="mt-3 text-slate-300">
                  My current focus is building a strong foundation in computer
                  engineering while developing deeper interests in machine
                  learning, AI, and applied software systems.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                  <p className="text-3xl font-bold">4</p>
                  <p className="mt-2 text-slate-300">Selected projects</p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                  <p className="text-3xl font-bold">2</p>
                  <p className="mt-2 text-slate-300">Core programming languages</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-14 md:px-10 lg:px-12">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {highlights.map((item) => (
            <div
              key={item}
              className="rounded-2xl border border-white/10 bg-white/5 p-5 text-sm text-slate-200"
            >
              {item}
            </div>
          ))}
        </div>
      </section>

      <section
        id="skills"
        className="mx-auto max-w-6xl px-6 py-10 md:px-10 lg:px-12"
      >
        <div className="mb-8">
          <p className="text-sm uppercase tracking-[0.2em] text-cyan-200">
            Skills
          </p>
          <h2 className="mt-2 text-3xl font-bold">Technical Toolbox</h2>
          <p className="mt-3 max-w-2xl text-slate-400">
            A developing foundation in programming, research, and analytical
            thinking.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          {skills.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 md:px-10 lg:px-12">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <p className="text-sm uppercase tracking-[0.2em] text-cyan-200">
              Relevant Coursework
            </p>
            <h2 className="mt-2 text-3xl font-bold">Academic Foundation</h2>
            <div className="mt-5 space-y-4 text-slate-300">
              <p>
                <span className="font-semibold text-white">EK-125</span> —
                Introduction to Programming with Python at Boston University
              </p>
              <p>
                <span className="font-semibold text-white">
                  AP Computer Science A
                </span>{" "}
                — Java programming foundation developed in high school
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-400/10 to-indigo-500/10 p-8">
            <p className="text-sm uppercase tracking-[0.2em] text-cyan-200">
              Website Built With
            </p>
            <h2 className="mt-2 text-3xl font-bold">Tech Stack</h2>
            <div className="mt-5 flex flex-wrap gap-3">
              {["Next.js", "React", "TypeScript", "Tailwind CSS"].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm text-slate-100"
                >
                  {item}
                </span>
              ))}
            </div>
            <p className="mt-5 text-slate-300">
              This portfolio website was built using a modern frontend stack to
              present my background, interests, and projects in a clean and
              professional format.
            </p>
          </div>
        </div>
      </section>

      <section
        id="projects"
        className="mx-auto max-w-6xl px-6 py-10 md:px-10 lg:px-12"
      >
        <div className="mb-10">
          <p className="text-sm uppercase tracking-[0.2em] text-cyan-200">
            Projects
          </p>
          <h2 className="mt-2 text-3xl font-bold">
            Early Research & Technical Projects
          </h2>
          <p className="mt-3 max-w-3xl text-slate-400">
            These projects were completed during high school and reflect my
            early research experience, interdisciplinary curiosity, and growing
            interest in artificial intelligence and engineering.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {projects.map((project) => (
            <div
              key={project.title}
              className="rounded-3xl border border-white/10 bg-white/5 p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/30 hover:bg-white/10"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <h3 className="text-xl font-semibold">{project.title}</h3>
                <span className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-xs text-cyan-200">
                  {project.period}
                </span>
              </div>

              <p className="mt-4 leading-7 text-slate-300">
                {project.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-slate-900 px-3 py-1 text-xs text-slate-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 md:px-10 lg:px-12">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <p className="text-sm uppercase tracking-[0.2em] text-cyan-200">
              Leadership & Activities
            </p>
            <h2 className="mt-2 text-3xl font-bold">Beyond Academics</h2>
            <div className="mt-5 space-y-4 text-slate-300">
              <p>
              Participated in the Mechatronics Club and worked on the mechanical side of VEX robotics competitions, contributing to teams that received multiple competition awards.
              </p>
              <p>
                Participated in soccer and basketball, strengthening discipline,
                consistency, and teamwork.
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <p className="text-sm uppercase tracking-[0.2em] text-cyan-200">
              Looking Ahead
            </p>
            <h2 className="mt-2 text-3xl font-bold">Current Direction</h2>
            <div className="mt-5 space-y-4 text-slate-300">
              <p>
                Building a stronger technical foundation in computer engineering
                at Boston University.
              </p>
              <p>
                Planning to deepen my experience through future machine learning
                coursework and software projects.
              </p>
              <p>
                Interested in opportunities that connect AI, research, and
                practical real-world impact.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-6 py-16 md:px-10 lg:px-12">
          <div className="flex flex-col gap-6 rounded-3xl border border-white/10 bg-white/5 p-8 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-cyan-200">
                Contact
              </p>
              <h2 className="mt-2 text-3xl font-bold">Get in Touch</h2>
              <p className="mt-3 text-slate-400">Email: baroncul@bu.edu</p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="mailto:baroncul@bu.edu"
                className="rounded-2xl bg-white px-5 py-3 font-medium text-slate-950"
              >
                Email Me
              </a>
              <a
                href="https://github.com/baroncul-commits"
                target="_blank"
                rel="noreferrer"
                className="rounded-2xl border border-white/20 px-5 py-3 font-medium text-white transition hover:bg-white/5"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
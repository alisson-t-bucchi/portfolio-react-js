import { ArrowUpRight, Award, Cloud, ShieldCheck, Sparkles } from "lucide-react"
import { Reveal, RevealItem } from "./Reveal"

const experience = [
  "Design and execute test strategies for authentication and authorization workflows.",
  "Develop automated tests and performance load tests.",
  "Analyze metrics and logs to identify issues and improve reliability.",
  "Integrate testing into CI/CD pipelines.",
]

const credentials = [
  { title: "AWS Certified Cloud Practitioner", provider: "Amazon Web Services", year: "Issued 2024", icon: Cloud },
  { title: "Python Professional Certificate", provider: "Python Institute", year: "Issued 2024", icon: Award },
]

export function ExperienceSection() {
  return (
    <section id="experience" className="scroll-mt-24 border-b border-white/[0.07]">
      <Reveal className="mx-auto grid w-full max-w-[1800px] gap-6 px-5 py-9 sm:px-8 md:grid-cols-[260px_minmax(0,1fr)] md:gap-9 lg:px-10 lg:py-11 xl:grid-cols-[300px_minmax(0,1fr)] xl:gap-12 xl:px-12 xl:py-12">
        <RevealItem>
          <h2 className="text-2xl font-semibold leading-tight text-slate-100 xl:text-3xl">Professional <span className="text-sky-400">Experience</span></h2>
          <p className="mt-3 text-sm leading-6 text-slate-400 xl:text-base xl:leading-7">Building quality into software and data systems.</p>
          <a href="https://issuu.com/alisson-tech-dev/docs/professional_skills_documents_alisson" target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 rounded-md border border-sky-400/30 px-4 py-2.5 text-xs font-medium text-slate-200 transition hover:border-sky-300 xl:text-sm">
            View Full Resume <ArrowUpRight size={15} />
          </a>
        </RevealItem>
        <RevealItem>
        <article className="rounded-2xl border border-blue-200/20 bg-gradient-to-br from-[#18304c] to-[#11233a] p-6 shadow-[0_8px_24px_rgba(0,0,0,0.16),inset_0_1px_0_rgba(186,230,253,0.06)] transition duration-300 hover:-translate-y-1 hover:border-sky-300/40 sm:p-7 xl:p-8">
          <div className="flex items-start gap-5">
            <div className="rounded-xl bg-blue-500/15 p-3 text-blue-400"><ShieldCheck size={28} /></div>
            <div>
              <h3 className="text-base font-semibold text-slate-100 sm:text-lg xl:text-xl">Software Quality Assurance — Security, Performance &amp; Observability</h3>
              <ul className="mt-3 list-inside list-disc space-y-1.5 text-sm leading-6 text-slate-300 xl:text-base xl:leading-7">
                {experience.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <div className="mt-4 flex flex-wrap gap-2">
                {["OAuth", "Playwright", "JMeter", "k6", "GitHub Actions", "Grafana", "Observability"].map((item) => (
                  <span key={item} className="rounded-full bg-blue-300/10 px-3 py-1.5 text-xs text-sky-200">{item}</span>
                ))}
              </div>
            </div>
          </div>
        </article>
        </RevealItem>
      </Reveal>
    </section>
  )
}

export function CertificationsSection() {
  return (
    <section id="certifications" className="scroll-mt-24 border-b border-white/[0.07]">
      <Reveal className="mx-auto grid w-full max-w-[1800px] gap-6 px-5 py-9 sm:px-8 md:grid-cols-[260px_minmax(0,1fr)] md:gap-9 lg:px-10 lg:py-11 xl:grid-cols-[300px_minmax(0,1fr)] xl:gap-12 xl:px-12 xl:py-12">
        <RevealItem>
          <h2 className="text-2xl font-semibold leading-tight text-slate-100 xl:text-3xl">Certifications &amp; <span className="text-sky-400">Learning</span></h2>
          <p className="mt-3 text-sm leading-6 text-slate-400 xl:text-base xl:leading-7">Continuous learning is part of my journey.</p>
        </RevealItem>
        <RevealItem className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {credentials.map(({ title, provider, year, icon: Icon }) => (
            <article key={title} className="flex items-center gap-4 rounded-2xl border border-sky-200/[0.13] bg-gradient-to-br from-[#142943] to-[#102139] p-5 shadow-[0_8px_24px_rgba(0,0,0,0.16),inset_0_1px_0_rgba(186,230,253,0.05)] transition duration-300 hover:-translate-y-1 hover:border-amber-300/40 sm:p-6">
              <span className="rounded-xl bg-amber-400/10 p-3 text-amber-300"><Icon size={26} /></span>
              <div>
                <h3 className="text-sm font-semibold text-slate-100 xl:text-base">{title}</h3>
                <p className="mt-1.5 text-xs text-slate-400 xl:text-sm">{provider}</p>
                <p className="mt-1 text-xs text-slate-500 xl:text-sm">{year}</p>
              </div>
            </article>
          ))}
          <article className="flex items-center gap-4 rounded-2xl border border-sky-300/25 bg-gradient-to-br from-[#183653] to-[#11243d] p-5 shadow-[0_8px_24px_rgba(0,0,0,0.16),inset_0_1px_0_rgba(186,230,253,0.07)] transition duration-300 hover:-translate-y-1 hover:border-sky-200/50 sm:p-6">
            <span className="rounded-xl bg-blue-400/10 p-3 text-sky-300"><Sparkles size={26} /></span>
            <div>
              <h3 className="text-sm font-semibold text-slate-100 xl:text-base">Currently Exploring</h3>
              <p className="mt-1.5 text-xs leading-5 text-slate-400 xl:text-sm xl:leading-6">Apache Kafka · Distributed Streaming · PyFlink · Cloud Architecture &amp; AWS</p>
            </div>
          </article>
        </RevealItem>
      </Reveal>
    </section>
  )
}

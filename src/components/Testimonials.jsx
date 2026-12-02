import { useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { ArrowDownToLine, ChevronLeft, ChevronRight, Linkedin, Mail, Quote } from "lucide-react"
import Person1 from "../assets/images/patricia-moutinho.webp"
import Person2 from "../assets/images/eduardo-donzelli.webp"
import ContactGlobe from "../assets/images/contact-tech-globe.png"
import { Reveal, RevealItem } from "./Reveal"

const testimonials = [
  {
    text: "Alisson is a responsible, dynamic professional, highly collaborative and committed to continuous learning.",
    image: Person1,
    name: "Patricia Moutinho",
    title: "UI Designer and Software Testing — Logicalis Portugal",
  },
  {
    text: "Alisson brings dedication, discipline, and a genuine drive to learn and take on new challenges.",
    image: Person2,
    name: "Eduardo Donzelli Paino",
    title: "Platform Engineer — Streaming @PicPay Brasil",
  },
]

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0)
  const testimonial = testimonials[activeIndex]
  const changeTestimonial = (direction) => {
    setActiveIndex((index) => (index + direction + testimonials.length) % testimonials.length)
  }

  return (
    <section id="contact" className="scroll-mt-24">
      <Reveal className="mx-auto grid w-full max-w-[1800px] gap-7 px-5 py-9 sm:px-8 lg:grid-cols-[0.9fr_1.35fr] lg:gap-12 lg:px-10 lg:py-11 xl:gap-14 xl:px-12 xl:py-12">
        <RevealItem id="testimonials" className="flex flex-col justify-center lg:pr-5">
          <div className="flex items-center gap-3 text-sky-400"><Quote size={20} /><p className="text-xs font-semibold uppercase tracking-[0.18em] xl:text-sm">What People Say</p></div>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              <blockquote className="mt-4 text-sm leading-6 text-slate-300 xl:text-base xl:leading-7">&ldquo;{testimonial.text}&rdquo;</blockquote>
              <div className="mt-5 flex items-center gap-3">
                <img src={testimonial.image} alt="" className="h-12 w-12 rounded-full object-cover" />
                <div>
                  <p className="text-sm font-semibold text-slate-100">{testimonial.name}</p>
                  <p className="mt-1 text-xs text-slate-400 xl:text-sm">{testimonial.title}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="mt-4 flex items-center gap-2.5">
            <button type="button" aria-label="Previous testimonial" onClick={() => changeTestimonial(-1)} className="rounded-full border border-white/10 p-1.5 text-slate-300 hover:border-sky-400/40 hover:text-sky-300"><ChevronLeft size={16} /></button>
            {testimonials.map((item, index) => (
              <button key={item.name} type="button" aria-label={`Show testimonial from ${item.name}`} aria-pressed={activeIndex === index} onClick={() => setActiveIndex(index)} className={`h-2 w-2 rounded-full transition ${activeIndex === index ? "bg-sky-400" : "bg-slate-600 hover:bg-slate-400"}`} />
            ))}
            <button type="button" aria-label="Next testimonial" onClick={() => changeTestimonial(1)} className="rounded-full border border-white/10 p-1.5 text-slate-300 hover:border-sky-400/40 hover:text-sky-300"><ChevronRight size={16} /></button>
          </div>
        </RevealItem>

        <RevealItem className="relative isolate flex min-h-56 flex-col justify-center overflow-hidden border-t border-sky-400/50 pt-7 sm:pt-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0 xl:pl-12">
          <motion.img
            src={ContactGlobe}
            alt=""
            aria-hidden="true"
            animate={{ y: [0, -5, 0], rotate: [0, 1, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute bottom-0 right-0 z-0 w-56 max-w-none object-contain opacity-70 mix-blend-screen sm:w-64 lg:w-72"
          />
          <div className="relative z-10 max-w-[88%]">
            <p className="text-xl font-semibold tracking-tight text-slate-100 sm:text-2xl xl:text-3xl">Let&apos;s Build Something Reliable.</p>
            <p className="mt-3 text-xs leading-5 text-slate-400 sm:text-sm sm:leading-6 xl:text-base">I&apos;m always open to connecting with professionals, exploring new opportunities and discussing technology.</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href="https://www.linkedin.com/in/alisson-tex-bucchi/" target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-md bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-500 sm:text-sm"><Linkedin size={16} /> Connect on LinkedIn</a>
              <a href="mailto:alisson.bucchi@outlook.com" className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-md border border-slate-500/60 px-4 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-sky-300 sm:text-sm"><Mail size={16} /> Send me an Email</a>
              <a href="https://issuu.com/alisson-tech-dev/docs/professional_skills_documents_alisson" target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-md border border-slate-500/60 px-4 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-sky-300 sm:text-sm"><ArrowDownToLine size={16} /> Download Resume</a>
            </div>
          </div>
        </RevealItem>
      </Reveal>
    </section>
  )
}

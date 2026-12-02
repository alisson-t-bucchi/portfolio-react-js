// TechStackByCores.jsx

import JavaIcon from "../assets/icons/java-original.svg"
import PythonIcon from "../assets/icons/python-original.svg"
import JavaScriptIcon from "../assets/icons/javascript-original.svg"
import SeleniumIcon from "../assets/icons/selenium-original.svg"
import CypressIcon from "../assets/icons/cypressio-original.svg"
import MySQLIcon from "../assets/icons/mysql-original-wordmark.svg"
import PostmanIcon from "../assets/icons/postman-original.svg"
import PowerBIIcon from "../assets/icons/power-bi-icon.svg"
import PostgreSQLIcon from "../assets/icons/postgresql-original-wordmark.svg"
import AWSIcon from "../assets/icons/amazonwebservices-original-wordmark.svg"
import PandasIcon from "../assets/icons/pandas-original-wordmark.svg"
import PrismaIcon from "../assets/icons/prisma-original-wordmark.svg"
import PlaywrightIcon from "../assets/icons/playwright-original.svg"
import ScikitlearnIcon from "../assets/icons/scikitlearn-original.svg"
import TensorflowIcon from "../assets/icons/tensorflow-original.svg"
import RIcon from "../assets/icons/r-original.svg"
import ApacheSparkIcon from "../assets/icons/apachespark-original-wordmark.svg"
import GreatExpectationsIcon from "../assets/icons/great-expectations-reference.png"
import { Reveal, RevealItem } from "./Reveal"

const techStack = [
  {
    title: "Core Skills",
    description: "Technologies I use to test reliable systems",
    items: [
      { name: "Playwright", icon: PlaywrightIcon },
      { name: "Cypress", icon: CypressIcon },
      { name: "Selenium", icon: SeleniumIcon },
      { name: "APIs / REST", icon: PostmanIcon },
    ],
  },
  {
    title: "Data & Analytics",
    description: "Tools for data analysis and insights",
    items: [
      { name: "Power BI", icon: PowerBIIcon },
      { name: "Pandas", icon: PandasIcon },
      { name: "PostgreSQL", icon: PostgreSQLIcon },
      { name: "R", icon: RIcon },
      { name: "Great Expectations", icon: GreatExpectationsIcon },
    ],
  },
  {
    title: "Supporting Technologies",
    description: "Additional tools for development",
    items: [
      { name: "Python", icon: PythonIcon },
      { name: "JavaScript", icon: JavaScriptIcon },
      { name: "Java", icon: JavaIcon },
      { name: "Prisma", icon: PrismaIcon },
      { name: "SQL", icon: MySQLIcon },
    ],
  },
  {
    title: "Currently Exploring",
    description: "Technologies I'm actively learning",
    items: [
      { name: "AWS", icon: AWSIcon },
      { name: "Spark", icon: ApacheSparkIcon },
      { name: "Scikit-learn", icon: ScikitlearnIcon },
      { name: "TensorFlow", icon: TensorflowIcon },
    ],
  },
]

function TechItem({ icon, name }) {
  return (
    <div className="flex w-full flex-col items-center gap-2.5 text-center">
      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#4776a8] p-1.5 shadow-sm">
        <img src={icon} alt={name} className="h-8 w-8 object-contain transition-transform duration-200 hover:scale-105" />
      </span>
      <span className="text-center text-[11px] text-slate-300 xl:text-xs">{name}</span>
    </div>
  )
}

function TechSection({ title, description, items }) {
  return (
    <div className="rounded-2xl border border-sky-200/[0.13] bg-gradient-to-br from-[#142943] to-[#102139] p-5 text-center shadow-[0_8px_24px_rgba(0,0,0,0.16),inset_0_1px_0_rgba(186,230,253,0.05)] transition hover:border-sky-300/35 xl:p-6">
      <h3 className="text-sm font-semibold text-slate-100 xl:text-base">{title}</h3>
      <p className="mb-5 mt-1.5 text-xs text-slate-400 xl:text-sm">{description}</p>

      <div className="grid grid-cols-2 justify-items-center gap-x-3 gap-y-3">
        {items.map((item, index) => (
          <TechItem key={index} icon={item.icon} name={item.name} />
        ))}
      </div>
    </div>
  )
}

export default function TechStack() {
  return (
    <section id="skills" className="scroll-mt-24 border-b border-white/[0.07]">
      <Reveal className="mx-auto grid w-full max-w-[1800px] gap-6 px-5 py-9 sm:px-8 md:grid-cols-[260px_minmax(0,1fr)] md:gap-9 lg:px-10 lg:py-11 xl:grid-cols-[300px_minmax(0,1fr)] xl:gap-12 xl:px-12 xl:py-12">
        <RevealItem>
          <h2 className="text-2xl font-semibold leading-tight text-slate-100 xl:text-3xl">Technical <span className="text-sky-400">Expertise</span></h2>
          <p className="mt-3 text-sm leading-6 text-slate-400 xl:text-base xl:leading-7">A comprehensive skill set across modern technologies.</p>
        </RevealItem>
        <RevealItem className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {techStack.map((section) => <TechSection key={section.title} {...section} />)}
        </RevealItem>
      </Reveal>
    </section>
  )
}

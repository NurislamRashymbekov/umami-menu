import { Bike } from 'lucide-react'
import { Link } from 'react-router-dom'
import '../styles/hero.scss'

export default function Hero() {
  return (
    <section className="hero">
      <img
        src="/images/nigiri.webp"
        className="hero__photo"
        fetchPriority="high"
        alt="Нигири с лососем на деревянных палочках"
      />
      <div className="hero__waves" />
      <div className="hero__content">
        <div className="flex items-center gap-2 text-sm font-semibold text-white/85">
          <Bike className="text-[#ff6843]" size={21} />
          Доставка за 30–45 минут
        </div>
        <h1 className="my-5 text-[clamp(2.3rem,4.8vw,4.4rem)] leading-[1.04] tracking-[-0.05em]">
          Вкус Японии
          <br />
          <span className="text-[#ff6037]">у вас дома</span>
        </h1>
        <Link to="/#menu" className="primary mt-2 px-7 py-3.5">
          Смотреть меню
        </Link>
      </div>
      <svg
        className="hero__stamp"
        viewBox="0 0 42 78"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="2" y="2" width="38" height="74" rx="5" />
        <path d="M11 9v9q0 2 3 2h14q4 0 4-5M12 15l17-5M12 24h18v12H12zM12 30h18M8 46h7v17H8zM19 48h13M18 55h17M26 42v27M26 55q-3 8-10 13M26 55q3 7 9 12" />
      </svg>
    </section>
  )
}

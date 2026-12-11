import { Link } from 'react-router-dom'

export default function Logo() {
  return (
    <Link to="/" className="inline-flex items-center gap-1.5" aria-label="Umami — главная">
      <img src="/favicon.svg" className="size-9 sm:size-11" alt="" />
      <span className="text-[1.65rem] leading-none font-extrabold tracking-[-0.065em] sm:text-[2rem]">
        UMAMI
      </span>
    </Link>
  )
}

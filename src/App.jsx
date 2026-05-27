import { ArrowUpRight, Camera, Flame } from 'lucide-react'
import './App.css'

const services = [
  {
    id: 'photobooth',
    title: 'Photobooth',
    description: '사진 촬영과 공유를 위한 포토부스 서비스',
    href: 'https://photobooth.gangmin2.com',
    icon: Camera,
  },
  {
    id: 'tichup',
    title: 'Tichup',
    description: '티츄 게임의 점수를 간편하게 기록하는 카운터 앱',
    href: 'https://tichup.gangmin2.com',
    icon: Flame,
  },
]

function App() {
  return (
    <main className="page-shell">
      <section className="intro" aria-labelledby="page-title">
        <p className="eyebrow">gangmin2.com</p>
        <h1 id="page-title">필요한 서비스로 바로 이동하세요.</h1>
        <p className="intro-copy">
          gangmin2에서 운영하는 서비스를 한 곳에 모은 간단한 링크 허브입니다.
        </p>
      </section>

      <section className="service-grid" aria-label="서비스 링크">
        {services.map(({ id, title, description, href, icon: Icon }) => (
          <a key={id} className="service-card" href={href} rel="noreferrer">
            <span className="service-icon">
              <Icon size={24} aria-hidden="true" />
            </span>
            <span className="service-content">
              <span className="service-title">{title}</span>
              <span className="service-description">{description}</span>
            </span>
            <ArrowUpRight className="service-arrow" size={22} aria-hidden="true" />
          </a>
        ))}
      </section>
    </main>
  )
}

export default App

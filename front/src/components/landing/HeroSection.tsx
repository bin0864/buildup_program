import Sticker from '../deco/Sticker'
import './HeroSection.css'

export default function HeroSection() {
    return (
        <section className="hero">
            <div className="container hero__text">
                <Sticker
                    name="sun"
                    size={64}
                    className="hero__sun"
                />

                <Sticker
                    name="spark"
                    size={64}
                    className="hero__spark"
                />

                <h1 className="hero__title">
                    하루 한 장으로 쌓이는
                    <br />
                    나만의 <span className="hero__pill">다이어리</span>
                </h1>
            </div>
        </section>
    )
}
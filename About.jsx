import { useInView } from '../hooks/useInView'

const VALUES = ['🍃 Fresh Ingredients', '💰 Budget-Friendly', '🤝 Community First', '🇵🇭 Proudly Local', '❤️ Made with Love']

export default function About() {
  const { ref, visible } = useInView()

  return (
    <section id="about" ref={ref} className="bg-white py-16 px-5 md:px-[5%]">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

        {/* Visual */}
        <div className={`relative transition-all duration-700 ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
          <div className="bg-gradient-to-br from-amber-100 to-amber-200 rounded-3xl h-80 flex items-center justify-center text-8xl shadow-xl">
            🧋
          </div>
          <div className="absolute -bottom-4 -right-2 bg-taro text-white px-4 py-2 rounded-full font-bold text-sm shadow-lg">
            Est. 2024 · Locally Made 🇵🇭
          </div>
        </div>

        {/* Content */}
        <div className={`transition-all duration-700 delay-200 ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
          <span className="inline-block bg-yellow text-brown font-bold text-xs px-4 py-1.5 rounded-full uppercase tracking-wider mb-3">
            💬 Our Story
          </span>
          <h2 className="font-display text-3xl md:text-4xl text-brown mb-4">
            From a Small Dream to Your Favorite Sippin' Spot
          </h2>
          <p className="text-muted leading-relaxed mb-3 text-sm">
            SipSip started as a simple dream — two friends who loved milk tea but couldn't always afford the fancy shops.
            We wanted to prove that <strong className="text-brown">great taste doesn't have to be expensive.</strong>
          </p>
          <p className="text-muted leading-relaxed mb-3 text-sm">
            We started mixing recipes in our kitchen, testing on friends and family, until we found the perfect balance
            of quality and affordability. Today, SipSip is a growing neighborhood staple.
          </p>
          <p className="text-muted leading-relaxed mb-6 text-sm">
            Every cup is made with love, fresh ingredients, and a commitment to giving you the best value for your pera. 💛
          </p>

          <div className="flex flex-wrap gap-2">
            {VALUES.map(v => (
              <span key={v}
                className="bg-[#FFF8EE] border-2 border-amber-200 text-brown text-xs font-bold px-3 py-1.5 rounded-full">
                {v}
              </span>
            ))}
          </div>

          <div className="flex gap-3 mt-6">
            <a href="#order"
              className="bg-caramel text-white px-6 py-2.5 rounded-full font-bold text-sm hover:bg-brown transition-colors">
              Hire Me
            </a>
            <a href="#contact"
              className="border-2 border-caramel text-caramel px-6 py-2.5 rounded-full font-bold text-sm hover:bg-caramel hover:text-white transition-colors">
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

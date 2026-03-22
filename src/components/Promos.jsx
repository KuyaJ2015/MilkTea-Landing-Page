import { useInView } from '../hooks/useInView'
import { PROMOS } from '../data/menu'

export default function Promos() {
  const { ref, visible } = useInView()

  return (
    <section id="promos" ref={ref} className="bg-white py-16 px-5 md:px-[5%]">
      <div className="max-w-6xl mx-auto">
        <span className="inline-block bg-yellow text-brown font-bold text-xs px-4 py-1.5 rounded-full uppercase tracking-wider mb-3">
          🎁 Promos
        </span>
        <h2 className="font-display text-3xl md:text-4xl text-brown mb-2">Hot Deals for You!</h2>
        <p className="text-muted mb-8">Exclusive deals because you deserve the best value!</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {PROMOS.map((promo, i) => (
            <div key={promo.title}
              className={`bg-gradient-to-br ${promo.color} rounded-2xl p-6 text-white relative overflow-hidden
                hover:-translate-y-1 transition-all duration-300
                ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
              style={{ transitionDelay: `${i * 120}ms` }}>
              {/* Decorative circle */}
              <div className="absolute -top-8 -right-8 w-28 h-28 rounded-full bg-white/10" />

              <span className="inline-block bg-white/25 text-xs font-bold px-3 py-1 rounded-full mb-3 tracking-wider uppercase">
                {promo.label}
              </span>
              <h3 className="font-display text-2xl mb-1">{promo.title}</h3>
              <div className="font-display text-4xl my-2 drop-shadow">{promo.value}</div>
              <p className="text-sm opacity-90 leading-relaxed">{promo.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

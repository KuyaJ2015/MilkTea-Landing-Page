import { useInView } from '../hooks/useInView'
import { WHY_US } from '../data/menu'

const iconBg = ['bg-amber-50', 'bg-purple-50', 'bg-green-50', 'bg-yellow-50']

export default function WhyUs() {
  const { ref, visible } = useInView()

  return (
    <section ref={ref} className="bg-gradient-to-br from-[#FFF3DC] to-[#FFF0F5] py-16 px-5 md:px-[5%]">
      <div className="max-w-6xl mx-auto">
        <span className="inline-block bg-yellow text-brown font-bold text-xs px-4 py-1.5 rounded-full uppercase tracking-wider mb-3">
          💛 Why SipSip
        </span>
        <h2 className="font-display text-3xl md:text-4xl text-brown mb-8">Why Students Love Us</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {WHY_US.map((item, i) => (
            <div key={item.title}
              className={`bg-white rounded-2xl p-6 border-2 border-amber-100
                hover:-translate-y-1 transition-all duration-300
                ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
              style={{ transitionDelay: `${i * 100}ms` }}>
              <div className={`w-14 h-14 ${iconBg[i]} rounded-2xl flex items-center justify-center text-2xl mb-4`}>
                {item.icon}
              </div>
              <h3 className="font-bold text-brown mb-2">{item.title}</h3>
              <p className="text-sm text-muted leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

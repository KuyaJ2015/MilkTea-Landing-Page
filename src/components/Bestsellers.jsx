import { useInView } from '../hooks/useInView'
import { BESTSELLERS } from '../data/menu'

function DrinkCard({ drink, onAdd, index, visible }) {
  return (
    <div className={`bg-[#FFFAF3] rounded-2xl overflow-hidden border-2 border-amber-100
      hover:-translate-y-1 hover:shadow-xl hover:shadow-amber-100 transition-all duration-300 cursor-pointer
      ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
      style={{ transitionDelay: `${index * 100}ms` }}
      onClick={() => onAdd(drink.name, drink.emoji, drink.price)}>

      {/* Image area */}
      <div className={`h-40 flex items-center justify-center text-6xl bg-gradient-to-br ${drink.bg} relative`}>
        {drink.emoji}
        {drink.badge && (
          <span className={`absolute top-2.5 right-2.5 text-xs font-bold px-2.5 py-1 rounded-full ${drink.badgeColor}`}>
            {drink.badge}
          </span>
        )}
      </div>

      {/* Info */}
      <div className="p-4">
        <h3 className="font-bold text-brown mb-1">{drink.name}</h3>
        <p className="text-xs text-muted mb-3 leading-relaxed">{drink.desc}</p>
        <div className="flex items-center justify-between">
          <span className="font-display text-xl text-caramel">₱{drink.price}</span>
          <button
            onClick={e => { e.stopPropagation(); onAdd(drink.name, drink.emoji, drink.price) }}
            className="bg-caramel text-white px-4 py-1.5 rounded-full text-xs font-bold hover:bg-brown transition-colors">
            + Add
          </button>
        </div>
      </div>
    </div>
  )
}

export default function Bestsellers({ onAddToCart }) {
  const { ref, visible } = useInView()

  return (
    <section id="bestsellers" ref={ref} className="bg-white py-16 px-5 md:px-[5%]">
      <div className="max-w-6xl mx-auto">
        <span className="inline-block bg-yellow text-brown font-bold text-xs px-4 py-1.5 rounded-full uppercase tracking-wider mb-3">
          ⭐ Best Sellers
        </span>
        <h2 className="font-display text-3xl md:text-4xl text-brown mb-2">Customer Favorites</h2>
        <p className="text-muted mb-8 max-w-lg">
          Our most-loved drinks — tried, tested, and approved by hundreds of happy customers!
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {BESTSELLERS.map((drink, i) => (
            <DrinkCard key={drink.name} drink={drink} onAdd={onAddToCart} index={i} visible={visible} />
          ))}
        </div>
      </div>
    </section>
  )
}

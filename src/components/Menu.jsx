import { useState } from 'react'
import { useInView } from '../hooks/useInView'
import { MENU_ITEMS, MENU_TABS } from '../data/menu'

export default function Menu({ onAddToCart }) {
  const [activeTab, setActiveTab] = useState('All')
  const { ref, visible } = useInView()

  const filtered = activeTab === 'All'
    ? MENU_ITEMS
    : MENU_ITEMS.filter(d => d.cat === activeTab.toLowerCase().replace(' ', '-'))

  return (
    <section id="menu" ref={ref} className="bg-[#FFF8EE] py-16 px-5 md:px-[5%]">
      <div className="max-w-6xl mx-auto">
        <span className="inline-block bg-yellow text-brown font-bold text-xs px-4 py-1.5 rounded-full uppercase tracking-wider mb-3">
          📋 Full Menu
        </span>
        <h2 className="font-display text-3xl md:text-4xl text-brown mb-2">Our Drink Menu</h2>
        <p className="text-muted mb-6 max-w-lg">
          All drinks available in Small (S) and Large (L). Sugar level adjustable!
        </p>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-6 pb-4 border-b border-amber-100">
          {MENU_TABS.map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-full text-sm font-bold transition-all
                ${activeTab === tab
                  ? 'bg-caramel text-white shadow-md shadow-amber-200'
                  : 'bg-white border-2 border-amber-200 text-muted hover:border-caramel hover:text-caramel'}`}>
              {tab}
            </button>
          ))}
        </div>

        {/* Menu list */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
          {filtered.map((item, i) => (
            <div key={item.name}
              className={`bg-white rounded-2xl p-3.5 flex items-center gap-3 border border-amber-100
                hover:shadow-md transition-all cursor-pointer
                ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              style={{ transitionDelay: `${i * 40}ms` }}
              onClick={() => onAddToCart(item.name, item.emoji, item.s)}>
              <div className="w-11 h-11 bg-[#FFF8EE] rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
                {item.emoji}
              </div>
              <div className="flex-1">
                <div className="font-bold text-brown text-sm">{item.name}</div>
                <div className="text-xs text-muted">Small / Large</div>
              </div>
              <div className="text-right">
                <div className="font-display text-caramel text-sm">₱{item.s} / ₱{item.l}</div>
                <button
                  onClick={e => { e.stopPropagation(); onAddToCart(item.name, item.emoji, item.s) }}
                  className="mt-1 bg-caramel text-white text-xs px-2.5 py-1 rounded-full font-bold hover:bg-brown transition-colors">
                  + Add
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

import { useEffect, useState } from 'react'

const ROLES = ['Milk Tea Lovers 🧋', 'Students 🎓', 'Barkada Hangouts 🎉', 'Night Owls 🌙']

export default function Hero({ onAddToCart }) {
  const [text, setText] = useState('')
  const [roleIdx, setRoleIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)
  const [charIdx, setCharIdx] = useState(0)

  useEffect(() => {
    const role = ROLES[roleIdx]
    let t
    if (!deleting && charIdx < role.length) t = setTimeout(() => setCharIdx(i => i + 1), 80)
    else if (!deleting && charIdx === role.length) t = setTimeout(() => setDeleting(true), 2000)
    else if (deleting && charIdx > 0) t = setTimeout(() => setCharIdx(i => i - 1), 45)
    else { setDeleting(false); setRoleIdx(i => (i + 1) % ROLES.length) }
    setText(role.slice(0, charIdx))
    return () => clearTimeout(t)
  }, [charIdx, deleting, roleIdx])

  return (
    <section id="home" className="bg-gradient-to-br from-[#FFF3DC] via-[#FFE8C0] to-[#FFF0F5] pt-24 pb-12 px-5 md:px-[5%] overflow-hidden">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

        {/* Left */}
        <div className="animate-fade-up">
          <div className="inline-flex items-center gap-2 bg-yellow px-4 py-1.5 rounded-full font-bold text-brown text-xs mb-5">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            🎉 Student-Friendly Prices!
          </div>

          <h1 className="font-display text-4xl sm:text-5xl leading-tight text-brown mb-4">
            Delicious Milk Tea<br />That{' '}
            <span className="text-gradient">Fits Your Budget</span> ☕
          </h1>

          <div className="text-lg font-bold text-caramel mb-5 h-8 flex items-center gap-1">
            Made for {text}
            <span className="inline-block w-0.5 h-5 bg-caramel animate-blink" />
          </div>

          <p className="text-muted leading-relaxed mb-8 max-w-md">
            Fresh, flavorful, and sulit — SipSip is your neighborhood go-to for premium milk tea
            without the premium price tag. Perfect for students and barkada hangouts!
          </p>

          <div className="flex flex-col sm:flex-row gap-3 mb-8">
            <a href="#order"
              className="text-center bg-caramel text-white px-8 py-3.5 rounded-full font-bold hover:bg-brown transition-all hover:-translate-y-0.5 shadow-lg shadow-amber-200">
              🧋 Order Now
            </a>
            <a href="#menu"
              className="text-center border-2 border-brown text-brown px-8 py-3.5 rounded-full font-bold hover:bg-brown hover:text-white transition-all">
              View Menu
            </a>
          </div>

          <div className="flex gap-8 pt-5 border-t border-amber-200">
            {[['₱39', 'Starts At'], ['20+', 'Flavors'], ['5★', 'Student Fave']].map(([num, label]) => (
              <div key={label} className="text-center">
                <div className="font-display text-2xl text-caramel">{num}</div>
                <div className="text-xs text-muted font-semibold uppercase tracking-wide">{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — Tea Cup Illustration */}
        <div className="hidden md:flex justify-center items-center">
          <div className="relative w-72 h-72">
            {/* Glow */}
            <div className="absolute inset-0 rounded-full bg-amber-200/40 blur-3xl" />

            {/* Cup */}
            <div className="relative w-48 h-52 mx-auto mt-8">
              {/* Straw */}
              <div className="absolute -top-14 right-10 w-3 h-28 bg-gradient-to-r from-pink-300 to-pink-400 rounded-full rotate-6 z-10" />
              {/* Cup body */}
              <div className="w-full h-full bg-gradient-to-br from-amber-200 to-caramel rounded-[20px_20px_40px_40px] shadow-2xl shadow-amber-300/40 relative">
                {/* Lid */}
                <div className="absolute -top-5 -left-2 -right-2 h-8 bg-gradient-to-br from-amber-300 to-caramel rounded-xl" />
                {/* Liquid */}
                <div className="absolute bottom-0 left-0 right-0 h-[65%] bg-gradient-to-b from-amber-700 to-amber-900 rounded-[0_0_36px_36px] overflow-hidden">
                  <div className="absolute top-0 left-0 right-0 h-3 bg-white/10 rounded-full" />
                  {/* Pearls */}
                  {[
                    { size: 18, bottom: 18, left: 20 }, { size: 22, bottom: 10, left: 48 },
                    { size: 16, bottom: 20, left: 78 }, { size: 20, bottom: 12, left: 104 },
                    { size: 18, bottom: 18, left: 132 },
                  ].map((b, i) => (
                    <div key={i} className="absolute rounded-full bg-gradient-to-br from-amber-900 to-amber-950"
                      style={{ width: b.size, height: b.size, bottom: b.bottom, left: b.left }} />
                  ))}
                </div>
              </div>
            </div>

            {/* Floating emojis */}
            <span className="absolute top-2 left-2 text-2xl animate-float">🌿</span>
            <span className="absolute top-4 right-0 text-2xl animate-float-slow" style={{ animationDelay: '.8s' }}>✨</span>
            <span className="absolute bottom-8 left-0 text-2xl animate-float" style={{ animationDelay: '1.5s' }}>🫧</span>
          </div>
        </div>
      </div>
    </section>
  )
}

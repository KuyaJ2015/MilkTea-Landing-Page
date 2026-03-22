const NAV = ['Home', 'Menu', 'Promos', 'Order', 'About', 'Contact']

export default function Footer() {
  return (
    <footer className="bg-brown text-white/80 py-10 px-5 md:px-[5%]">
      <div className="max-w-6xl mx-auto">

        {/* Top */}
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-6 pb-8 border-b border-white/10">

          {/* Brand */}
          <div>
            <div className="font-display text-2xl text-white mb-2">
              Sip<span className="text-yellow">Sip</span> 🧋
            </div>
            <p className="text-xs text-white/50 max-w-xs leading-relaxed">
              Your neighborhood milk tea — affordable, delicious, and sulit. Made for students, by students.
            </p>
          </div>

          {/* Nav links */}
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-white/40 mb-3">Quick Links</div>
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {NAV.map(l => (
                <li key={l}>
                  <a href={`#${l.toLowerCase()}`}
                    className="text-xs text-white/60 hover:text-yellow transition-colors font-semibold tracking-wide uppercase">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-white/40 mb-3">Follow Us</div>
            <div className="flex gap-3">
              {[
                { icon: 'fa-brands fa-facebook-f', href: '#' },
                { icon: 'fa-brands fa-instagram', href: '#' },
                { icon: 'fa-brands fa-tiktok', href: '#' },
              ].map(s => (
                <a key={s.icon} href={s.href}
                  className="w-9 h-9 rounded-xl border border-white/20 flex items-center justify-center text-white/60 hover:text-yellow hover:border-yellow transition-all hover:-translate-y-0.5">
                  <i className={`${s.icon} text-sm`} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-2 pt-6 text-xs text-white/40">
          <p>© 2024 SipSip Milk Tea. All rights reserved.</p>
          <p>Made with ❤️ in the Philippines 🇵🇭</p>
        </div>
      </div>
    </footer>
  )
}

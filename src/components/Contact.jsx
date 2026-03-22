import { useInView } from '../hooks/useInView'

const CONTACT_INFO = [
  { icon: 'fa-solid fa-location-dot', color: 'bg-amber-50 text-caramel', label: 'Address', value: '123 Sampaguita St., Near Palengke\nQuezon City, Metro Manila 1100' },
  { icon: 'fa-solid fa-phone', color: 'bg-purple-50 text-purple-500', label: 'Phone / Viber', value: '0912-345-6789' },
  { icon: 'fa-regular fa-clock', color: 'bg-green-50 text-green-500', label: 'Hours', value: 'Mon–Sat: 10AM – 9PM\nSunday: 12NN – 8PM' },
  { icon: 'fa-regular fa-envelope', color: 'bg-pink-50 text-pink-500', label: 'Email', value: 'hello@sipsip.ph' },
]

const SOCIALS = [
  { icon: 'fa-brands fa-facebook-f', bg: 'bg-[#1877F2]', href: '#' },
  { icon: 'fa-brands fa-instagram', bg: 'bg-gradient-to-br from-orange-400 via-pink-500 to-purple-600', href: '#' },
  { icon: 'fa-brands fa-tiktok', bg: 'bg-black', href: '#' },
]

export default function Contact() {
  const { ref, visible } = useInView()

  return (
    <section id="contact" ref={ref} className="bg-[#FFF8EE] py-16 px-5 md:px-[5%]">
      <div className="max-w-6xl mx-auto">
        <span className="inline-block bg-yellow text-brown font-bold text-xs px-4 py-1.5 rounded-full uppercase tracking-wider mb-3">
          📍 Find Us
        </span>
        <h2 className="font-display text-3xl md:text-4xl text-brown mb-2">Location & Contact</h2>
        <p className="text-muted mb-8 max-w-lg">Come visit us or reach out — we'd love to hear from you!</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Contact Info Card */}
          <div className={`bg-white rounded-2xl p-6 border border-amber-100 transition-all duration-700
            ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
            <h3 className="font-bold text-brown text-lg mb-5 flex items-center gap-2">
              <i className="fa-solid fa-circle-info text-caramel" /> Get In Touch
            </h3>

            <div className="flex flex-col gap-4">
              {CONTACT_INFO.map(item => (
                <div key={item.label} className="flex items-start gap-3">
                  <div className={`w-10 h-10 rounded-xl ${item.color} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                    <i className={`${item.icon} text-sm`} />
                  </div>
                  <div>
                    <div className="font-bold text-brown text-sm">{item.label}</div>
                    <div className="text-muted text-xs mt-0.5 leading-relaxed whitespace-pre-line">{item.value}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Social links */}
            <div className="flex gap-3 mt-6 pt-5 border-t border-amber-100">
              {SOCIALS.map(s => (
                <a key={s.icon} href={s.href}
                  className={`w-10 h-10 ${s.bg} rounded-xl flex items-center justify-center text-white text-sm hover:-translate-y-0.5 transition-transform`}>
                  <i className={s.icon} />
                </a>
              ))}
            </div>
          </div>

          {/* Map Card */}
          <div className={`bg-white rounded-2xl p-6 border border-amber-100 transition-all duration-700 delay-200
            ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
            <h3 className="font-bold text-brown text-lg mb-4 flex items-center gap-2">
              <i className="fa-solid fa-map text-caramel" /> Our Location
            </h3>

            {/* Map placeholder */}
            <div className="bg-gradient-to-br from-green-100 to-green-200 rounded-xl h-48 flex flex-col items-center justify-center gap-2 text-green-700 mb-4">
              <i className="fa-solid fa-location-dot text-3xl" />
              <span className="font-bold">SipSip Milk Tea</span>
              <span className="text-xs opacity-70">123 Sampaguita St., QC</span>
            </div>

            <div className="bg-[#FFF8EE] rounded-xl p-4 space-y-2">
              <p className="text-muted text-xs leading-relaxed">
                📍 <strong className="text-brown">Landmark:</strong> Near the palengke, beside the sari-sari store with the blue roof.
              </p>
              <p className="text-muted text-xs leading-relaxed">
                🚌 <strong className="text-brown">Commute:</strong> Ride a jeep going to Cubao, drop off at Sampaguita Corner.
              </p>
            </div>

            {/* Hours grid */}
            <div className="grid grid-cols-2 gap-2 mt-4">
              {[
                ['Mon – Fri', '10AM – 9PM'],
                ['Saturday', '10AM – 9PM'],
                ['Sunday', '12NN – 8PM'],
                ['Holidays', 'Check IG 📸'],
              ].map(([day, time]) => (
                <div key={day} className="bg-[#FFF8EE] rounded-lg p-2.5 border border-amber-100">
                  <div className="text-xs text-muted font-semibold">{day}</div>
                  <div className="text-sm font-bold text-brown mt-0.5">{time}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

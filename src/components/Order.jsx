import { useState } from 'react'

export default function Order({ cart, onChangeQty, onConfirm, getTotal }) {
  const [note, setNote] = useState('')
  const keys = Object.keys(cart)
  const total = getTotal()

  const handleConfirm = () => {
    onConfirm(note)
    setNote('')
  }

  return (
    <section id="order" className="bg-[#FFF8EE] py-16 px-5 md:px-[5%]">
      <div className="max-w-6xl mx-auto">
        <span className="inline-block bg-yellow text-brown font-bold text-xs px-4 py-1.5 rounded-full uppercase tracking-wider mb-3">
          🛒 Order Now
        </span>
        <h2 className="font-display text-3xl md:text-4xl text-brown mb-2">Build Your Order</h2>
        <p className="text-muted mb-8">Click + on any drink to add it. Adjust quantities below!</p>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6">

          {/* Order items */}
          <div className="flex flex-col gap-3">
            {keys.length === 0 ? (
              <div className="text-center py-12 text-muted border-2 border-dashed border-amber-200 rounded-2xl">
                <div className="text-4xl mb-3">🧋</div>
                <p className="font-semibold">Your order is empty.</p>
                <p className="text-sm mt-1">Add drinks from the menu above!</p>
              </div>
            ) : keys.map(name => {
              const item = cart[name]
              return (
                <div key={name} className="bg-white rounded-2xl p-4 flex items-center gap-3 border border-amber-100 flex-wrap">
                  <div className="w-12 h-12 bg-[#FFF8EE] rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
                    {item.emoji}
                  </div>
                  <div className="flex-1 min-w-[120px]">
                    <div className="font-bold text-brown text-sm">{name}</div>
                    <div className="text-xs text-muted">₱{item.price} each</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => onChangeQty(name, -1)}
                      className="w-7 h-7 rounded-full border-2 border-caramel text-caramel font-bold hover:bg-caramel hover:text-white transition-all flex items-center justify-center text-lg leading-none">
                      −
                    </button>
                    <span className="font-bold text-brown w-6 text-center">{item.qty}</span>
                    <button onClick={() => onChangeQty(name, 1)}
                      className="w-7 h-7 rounded-full border-2 border-caramel text-caramel font-bold hover:bg-caramel hover:text-white transition-all flex items-center justify-center text-lg leading-none">
                      +
                    </button>
                  </div>
                  <div className="font-display text-caramel text-lg w-16 text-right">
                    ₱{item.price * item.qty}
                  </div>
                </div>
              )
            })}
          </div>

          {/* Order summary */}
          <div className="bg-white rounded-2xl p-5 border border-amber-100 h-fit lg:sticky lg:top-20">
            <h3 className="font-display text-xl text-brown mb-4 flex items-center gap-2">
              🧾 Order Summary
            </h3>

            <div className="flex flex-col gap-2 min-h-[60px]">
              {keys.length === 0 ? (
                <p className="text-muted text-sm text-center py-2">No items yet</p>
              ) : keys.map(name => {
                const item = cart[name]
                return (
                  <div key={name} className="flex justify-between text-sm text-muted">
                    <span>{item.emoji} {name} ×{item.qty}</span>
                    <span>₱{item.price * item.qty}</span>
                  </div>
                )
              })}
            </div>

            {keys.length > 0 && (
              <div className="flex justify-between items-baseline pt-3 mt-2 border-t-2 border-dashed border-amber-100">
                <span className="font-bold text-brown">Total</span>
                <span className="font-display text-2xl text-caramel">₱{total}</span>
              </div>
            )}

            <textarea
              value={note}
              onChange={e => setNote(e.target.value)}
              placeholder="Special instructions (sugar level, ice, toppings...)"
              rows={3}
              className="w-full mt-4 border-2 border-amber-100 rounded-xl p-3 text-sm text-brown resize-none outline-none focus:border-caramel transition-colors font-body placeholder-muted/60"
            />

            <button onClick={handleConfirm}
              className="w-full mt-3 bg-caramel text-white py-3.5 rounded-xl font-bold hover:bg-brown transition-colors flex items-center justify-center gap-2 text-sm">
              <i className="fa-solid fa-bag-shopping" />
              Confirm Order — ₱{total}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

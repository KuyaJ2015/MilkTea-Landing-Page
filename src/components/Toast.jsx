import { useEffect, useState } from 'react'

export default function Toast({ message, visible }) {
  return (
    <div className={`fixed bottom-6 right-6 z-50 bg-brown text-white px-5 py-3 rounded-full
      font-bold text-sm shadow-xl transition-all duration-300
      ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8 pointer-events-none'}`}>
      {message}
    </div>
  )
}

import { useState } from 'react'

const Footer = () => {
  const [emailSubscribe, setEmailSubscribe] = useState('')

  const handleSubscribe = (e) => {
    e.preventDefault()
    alert(`Спасибо за подписку!`)
    setEmailSubscribe('')
  }

  return (
    <footer className="bg-darkBlue text-white py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-2xl font-bold tracking-tighter">
            КВАНТ<span className="text-orange">.</span>
          </div>
          
          <div className="flex gap-6 text-sm">
            <a href="#services" className="text-gray-300 hover:text-orange transition-colors">Услуги</a>
            <a href="#howitworks" className="text-gray-300 hover:text-orange transition-colors">Процесс</a>
            <a href="#cases" className="text-gray-300 hover:text-orange transition-colors">Кейсы</a>
            <a href="#contacts" className="text-gray-300 hover:text-orange transition-colors">Контакты</a>
          </div>
          
          <form onSubmit={handleSubscribe} className="flex gap-2">
            <input
              type="email"
              value={emailSubscribe}
              onChange={(e) => setEmailSubscribe(e.target.value)}
              placeholder="email@gmail.com"
              required
              className="px-4 py-2 rounded-lg text-dark text-sm focus:outline-none focus:ring-2 focus:ring-orange"
            />
            <button type="submit" className="bg-orange text-white px-4 py-2 rounded-lg text-sm hover:bg-orange/90 transition-all">
              Отправить
            </button>
          </form>
        </div>
        
        <div className="pt-8 mt-8 border-t border-gray-700 text-center text-gray-400 text-xs">
          <p>© 2026 BoxPack Fulfillment. Все права защищены.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
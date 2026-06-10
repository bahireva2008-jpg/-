import { useState } from 'react'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import mapImage from '../assets/images/map.png'

const Contacts = () => {
  const [formName, setFormName] = useState('')
  const [formPhone, setFormPhone] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    alert(`Спасибо, ${formName}! Мы свяжемся с вами по номеру ${formPhone}`)
    setFormName('')
    setFormPhone('')
  }

  return (
    <section id="contacts" className="py-20 bg-light">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tighter text-darkBlue">
            Готовы <span className="text-orange">начать?</span>
          </h2>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <MapPin className="w-5 h-5 text-orange" />
                <h3 className="text-darkBlue font-bold">АДРЕС СКЛАДА</h3>
              </div>
              <p className="text-dark">Москва, Коровинское шоссе 35 ст. 4</p>
              <p className="text-gray-500 text-sm">Коледино, 12 минут от метро</p>
            </div>
            
            <div>
              <div className="flex items-center gap-3 mb-3">
                <Phone className="w-5 h-5 text-orange" />
                <h3 className="text-darkBlue font-bold">ТЕЛЕФОН</h3>
              </div>
              <p className="text-dark">8 (985) 297-31-68</p>
              <p className="text-gray-500 text-sm">WhatsApp | Telegram</p>
            </div>
            
            <div>
              <div className="flex items-center gap-3 mb-3">
                <Mail className="w-5 h-5 text-orange" />
                <h3 className="text-darkBlue font-bold">EMAIL</h3>
              </div>
              <p className="text-dark">info@boxpack.pro</p>
            </div>
            
            <div>
              <div className="flex items-center gap-3 mb-3">
                <Clock className="w-5 h-5 text-orange" />
                <h3 className="text-darkBlue font-bold">ЧАСЫ РАБОТЫ</h3>
              </div>
              <p className="text-dark">ПН-ПТ: 9:00 - 21:00</p>
              <p className="text-dark">СБ-ВС: 10:00 - 18:00</p>
            </div>
          </div>

          <div className="space-y-6">
            <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-card p-6">
              <input
                type="text"
                value={formName}
                onChange={(e) => setFormName(e.target.value)}
                placeholder="Ваше имя"
                required
                className="w-full p-3 mb-4 border border-gray-200 rounded-lg focus:outline-none focus:border-orange"
              />
              <input
                type="tel"
                value={formPhone}
                onChange={(e) => setFormPhone(e.target.value)}
                placeholder="Ваш номер телефона"
                required
                className="w-full p-3 mb-4 border border-gray-200 rounded-lg focus:outline-none focus:border-orange"
              />
              <button
                type="submit"
                className="w-full bg-orange text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange/90 transition-all"
              >
                ОТПРАВИТЬ
              </button>
            </form>
            
            <div className="bg-gray-100 rounded-xl h-64 overflow-hidden">
              <img 
                src={mapImage} 
                alt="Карта склада" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contacts
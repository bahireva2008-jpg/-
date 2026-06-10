import { ArrowRight, Play, X } from 'lucide-react'
import { useState } from 'react'
import packingVideo from '../assets/videos/packing-short.mp4'
import heroBg from '../assets/images/hero-bg.webp'

const Hero = () => {
  const [isVideoOpen, setIsVideoOpen] = useState(false)

  return (
    <section id="hero" className="min-h-screen flex items-center pt-20 relative">
      <div className="absolute inset-0">
        <img 
          src={heroBg} 
          alt="" 
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-white/80"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 py-12 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="animate-slideUp">
            <div className="inline-flex items-center gap-2 bg-orange/10 rounded-full px-3 py-1 mb-6">
              <span className="w-1.5 h-1.5 bg-orange rounded-full"></span>
              <span className="text-orange text-xs font-medium">3PL Fulfillment</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter text-darkBlue leading-[1.1] mb-5">
              Фулфилмент, который
              <span className="text-orange block mt-2">держит сроки</span>
            </h1>
            
            <p className="text-gray-500 text-base leading-relaxed mb-8 max-w-md">
              Автоматическая упаковка, видеофиксация каждого заказа, отправка в день заказа. Ноль ошибок — ноль проблем.
            </p>
            
            <div className="space-y-3 mb-8">
              {['5000+ заказов в день', '99.8% точность сборки', 'FBO/FBS для всех МП'].map((item, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="w-1 h-1 bg-orange rounded-full"></div>
                  <span className="text-gray-600 text-sm">{item}</span>
                </div>
              ))}
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3">
              <button 
                onClick={() => document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-darkBlue text-white px-6 py-3 rounded-lg text-sm font-medium hover:bg-darkBlue/90 transition-all inline-flex items-center gap-2 justify-center"
              >
                Рассчитать стоимость <ArrowRight className="w-4 h-4" />
              </button>
              <button 
                onClick={() => document.getElementById('contacts')?.scrollIntoView({ behavior: 'smooth' })}
                className="border border-gray-300 text-gray-600 px-6 py-3 rounded-lg text-sm font-medium hover:border-orange hover:text-orange transition-all"
              >
                Получить консультацию
              </button>
            </div>
          </div>
          
          <div className="relative animate-scaleIn">
            <div className="aspect-video rounded-2xl overflow-hidden bg-gradient-to-br from-darkBlue to-blue-900">
              {!isVideoOpen ? (
                <div 
                  className="w-full h-full flex items-center justify-center cursor-pointer group"
                  onClick={() => setIsVideoOpen(true)}
                >
                  <div className="text-center">
                    <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-all backdrop-blur-sm">
                      <Play className="w-8 h-8 text-white ml-1" />
                    </div>
                    <p className="text-white/80 text-sm">Смотреть видео</p>
                  </div>
                </div>
              ) : (
                <div className="relative w-full h-full">
                  <button 
                    className="absolute top-4 right-4 z-10 bg-black/50 rounded-full p-2"
                    onClick={() => setIsVideoOpen(false)}
                  >
                    <X className="w-4 h-4 text-white" />
                  </button>
                  <video 
                    className="w-full h-full object-cover"
                    controls
                    autoPlay
                    src={packingVideo}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
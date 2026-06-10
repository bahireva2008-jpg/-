import { Camera, Play, X } from 'lucide-react'
import { useState } from 'react'
import trainingVideo from '../assets/videos/training-full.mp4'

const VideoEvidence = () => {
  const [selectedVideo, setSelectedVideo] = useState(null)
  const [isDetailedVideoOpen, setIsDetailedVideoOpen] = useState(false)
  
  const stages = ['ПРИЁМКА', 'СОРТИРОВКА', 'УПАКОВКА', 'МАРКИРОВКА', 'ДОСТАВКА']

  return (
    <section id="videoevidence" className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tighter text-darkBlue">
            5 этапов <span className="text-orange">с видео</span>
          </h2>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-6 mb-12">
          {stages.map((stage, index) => (
            <div key={index} className="text-center group cursor-pointer" onClick={() => setSelectedVideo(stage)}>
              <div className="w-14 h-14 md:w-16 md:h-16 bg-white shadow-card rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:bg-orange/10 transition-all group-hover:scale-105">
                <Camera className="w-6 h-6 md:w-7 md:h-7 text-orange" />
              </div>
              <p className="text-darkBlue font-semibold text-xs md:text-sm">{stage}</p>
            </div>
          ))}
        </div>
        
        <div className="text-center">
          <p className="text-gray-500 mb-6 max-w-2xl mx-auto">
            Для каждого заказа в личном кабинете видеозапись всех 5 этапов обработки. Вы видите, как упаковывается ваш товар.
          </p>
          
          <button 
            onClick={() => setIsDetailedVideoOpen(true)}
            className="bg-orange text-white px-8 py-3 rounded-lg text-sm font-medium hover:bg-orange/90 transition-all inline-flex items-center gap-2"
          >
            <Play className="w-4 h-4" />
            Смотреть примеры видео
          </button>
        </div>
      </div>

      {selectedVideo && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4" onClick={() => setSelectedVideo(null)}>
          <div className="relative max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
            <button className="absolute -top-12 right-0 text-white hover:text-orange" onClick={() => setSelectedVideo(null)}>
              <X className="w-8 h-8" />
            </button>
            <div className="bg-white rounded-xl overflow-hidden">
              <div className="p-4 bg-darkBlue text-white">
                <h3 className="font-bold">Видео этапа: {selectedVideo}</h3>
              </div>
              <div className="aspect-video">
                <video className="w-full h-full" controls autoPlay src={trainingVideo} />
              </div>
            </div>
          </div>
        </div>
      )}

      {isDetailedVideoOpen && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4" onClick={() => setIsDetailedVideoOpen(false)}>
          <div className="relative max-w-5xl w-full" onClick={(e) => e.stopPropagation()}>
            <button className="absolute -top-12 right-0 text-white hover:text-orange" onClick={() => setIsDetailedVideoOpen(false)}>
              <X className="w-8 h-8" />
            </button>
            <div className="bg-white rounded-xl overflow-hidden">
              <div className="p-4 bg-darkBlue text-white">
                <h3 className="font-bold">Полное обучение работе на складе</h3>
              </div>
              <div className="aspect-video">
                <video className="w-full h-full" controls autoPlay src={trainingVideo} />
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default VideoEvidence
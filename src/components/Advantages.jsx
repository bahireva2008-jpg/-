import { Zap, Target, Shield, Headphones } from 'lucide-react'

const AdvantageBlock = ({ icon: Icon, title, description, align }) => {
  return (
    <div className={`flex flex-col md:flex-row items-center gap-6 ${
      align === 'right' ? 'md:flex-row-reverse' : ''
    }`}>
      <div className="w-16 h-16 bg-orange/10 rounded-2xl flex items-center justify-center shrink-0">
        <Icon className="w-8 h-8 text-orange" />
      </div>
      <div className={`text-center md:text-left ${align === 'right' ? 'md:text-right' : ''}`}>
        <h3 className="text-darkBlue font-bold text-xl mb-2">{title}</h3>
        <p className="text-gray-500 text-sm leading-relaxed max-w-md">{description}</p>
      </div>
    </div>
  )
}

const Advantages = () => {
  const advantages = [
    { icon: Zap, title: "Скорость", description: "Отправка в день заказа. 20 000 товаров обрабатываем в смену.", align: "left" },
    { icon: Target, title: "Точность", description: "Ноль ошибок благодаря автоматизации.", align: "right" },
    { icon: Shield, title: "Надежность", description: "Интеграция со всеми маркетплейцами. Адресное хранение, 24/7 безопасность. Страхование товара.", align: "left" },
    { icon: Headphones, title: "Поддержка", description: "Персональный менеджер 24/7.", align: "right" }
  ]

  return (
    <section className="py-20 bg-light">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tighter text-darkBlue">КВАНТ</h2>
          <div className="w-12 h-0.5 bg-orange mx-auto mt-4"></div>
        </div>
        <div className="space-y-12">
          {advantages.map((adv, index) => (
            <AdvantageBlock key={index} {...adv} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Advantages
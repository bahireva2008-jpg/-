const Step = ({ number, title, description, isLast }) => {
  return (
    <div className="flex gap-4">
      <div className="flex flex-col items-center">
        <div className="w-10 h-10 rounded-full bg-orange flex items-center justify-center shrink-0">
          <span className="text-white font-bold text-sm">{number}</span>
        </div>
        {!isLast && <div className="w-px h-12 bg-orange/30 mt-1"></div>}
      </div>
      <div className="pb-6">
        <h3 className="text-darkBlue font-bold text-base mb-1">{title}</h3>
        <p className="text-gray-500 text-sm">{description}</p>
      </div>
    </div>
  )
}

const HowItWorks = () => {
  const steps = [
    { number: 1, title: "Заявка", description: "на сайте или в Telegram" },
    { number: 2, title: "Расчёт", description: "индивидуально под ваш бизнес" },
    { number: 3, title: "Договор", description: "в ЭДО за 1 день" },
    { number: 4, title: "Приёмка", description: "заберём товар у поставщика" },
    { number: 5, title: "Упаковка", description: "автоматические линии + видео" },
    { number: 6, title: "Отправка", description: "на WB, ОЗОН, Яндекс.Маркет" },
    { number: 7, title: "Оплата", description: "на расчётный счёт" }
  ]

  return (
    <section id="howitworks" className="py-20 bg-light">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tighter text-darkBlue">
            Как <span className="text-orange">работает</span> сервис
          </h2>
          <p className="text-gray-500 mt-3">7 простых шагов к автоматизации</p>
        </div>
        
        <div className="max-w-md mx-auto">
          {steps.map((step, i) => (
            <Step key={step.number} {...step} isLast={i === steps.length - 1} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default HowItWorks
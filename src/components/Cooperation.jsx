const Cooperation = () => {
  const blocks = [
    {
      number: 1,
      title: "ДОГОВОР БЕЗ СКРЫТЫХ ПЛАТЕЖЕЙ",
      description: "Платите только за услуги, которые используете. Прозрачность — основа нашей работы."
    },
    {
      number: 2,
      title: "ИНДИВИДУАЛЬНЫЙ РАСЧЕТ",
      description: "Каждый бизнес уникален. Мы делаем смету под ваши объемы. Объемы > 10k — персональные условия."
    },
    {
      number: 3,
      title: "БЫСТРЫЙ СТАРТ",
      description: "Подключение за 3 дня. За 5 дней первые заказы обрабатываются."
    }
  ]

  return (
    <section className="py-20 bg-light">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tighter text-darkBlue">
            Как мы <span className="text-orange">работаем</span>
          </h2>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {blocks.map((block) => (
            <div key={block.number} className="bg-white rounded-xl p-8 shadow-card">
              <div className="w-12 h-12 bg-orange rounded-xl flex items-center justify-center mb-5">
                <span className="text-white font-bold text-xl">{block.number}</span>
              </div>
              <h3 className="text-darkBlue font-bold text-lg mb-3">{block.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{block.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Cooperation
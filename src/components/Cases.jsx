const CaseCard = ({ title, marketplace, volume, cost, perUnit, result }) => {
  return (
    <div className="bg-white rounded-xl p-6 shadow-card hover:shadow-lg transition-all">
      <h3 className="text-darkBlue font-bold text-xl mb-4">{title}</h3>
      <div className="space-y-2 text-sm mb-4">
        <div className="flex justify-between">
          <span className="text-gray-500">Маркетплейсы</span>
          <span className="text-dark font-medium">{marketplace}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-500">Объём</span>
          <span className="text-dark font-medium">{volume}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-500">Стоимость</span>
          <span className="text-dark font-medium">{cost}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-500">За единицу</span>
          <span className="text-dark font-medium">{perUnit}</span>
        </div>
      </div>
      {result && <div className="text-orange font-bold text-sm">{result}</div>}
    </div>
  )
}

const Cases = () => {
  const cases = [
    { title: "БАДЫ", marketplace: "WB + ОЗОН", volume: "500 шт/месяц", cost: "23 000 ₽", perUnit: "46 ₽", result: "10% сэкономил на логистике" },
    { title: "САМОКАТЫ", marketplace: "WB", volume: "100 шт/месяц", cost: "10 300 ₽", perUnit: "103 ₽", result: "Увеличили выручку на 20%" },
    { title: "СПОРТИВНЫЕ КОСТЮМЫ", marketplace: "WB + ОЗОН + ЯМ", volume: "2000 шт/месяц", cost: "176 000 ₽", perUnit: "88 ₽", result: "ROI за 2 месяца" }
  ]

  return (
    <section id="cases" className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tighter text-darkBlue">
            Реальные <span className="text-orange">кейсы</span>
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {cases.map((caseItem, index) => (
            <CaseCard key={index} {...caseItem} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Cases
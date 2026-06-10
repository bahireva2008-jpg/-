const ServiceCard = ({ title, description }) => {
  return (
    <div className="group p-6 rounded-xl bg-white shadow-card hover:shadow-lg hover:-translate-y-1 transition-all">
      <div className="w-10 h-10 rounded-lg bg-orange/10 flex items-center justify-center mb-4 group-hover:bg-orange group-hover:scale-110 transition-all">
        <div className="w-4 h-4 rounded-full bg-orange group-hover:bg-white transition-all"></div>
      </div>
      <h3 className="font-bold text-darkBlue mb-2">{title}</h3>
      <p className="text-gray-500 text-sm leading-relaxed">{description}</p>
    </div>
  )
}

const Services = () => {
  const services = [
    { title: "Приемка и Сортировка", description: "товара на наш склад" },
    { title: "Проверка на брак", description: "контроль качества перед отправкой" },
    { title: "Упаковка", description: "автоматизированная + ручная, любые материалы, видеофиксация" },
    { title: "Хранение товаров", description: "адресное хранение, 24/7 безопасность" },
    { title: "Сборка заказов", description: "моментальное поступление от МП, автосборка" },
    { title: "Отправка на МП", description: "FBO/FBS, все маркетплейсы подключены" },
    { title: "Интеграции", description: "WB, ОЗОН, Яндекс.Маркет, полная автоматизация" }
  ]

  return (
    <section id="services" className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tighter text-darkBlue">
            Наши <span className="text-orange">услуги</span>
          </h2>
        </div>
        
        <div className="grid md:grid-cols-3 gap-5">
          {services.map((service, i) => (
            <ServiceCard key={i} {...service} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
import wbLogo from '../assets/images/icons8-вб-64(1).png'
import ozonLogo from '../assets/images/icons8-озон-48.png'
import yandexLogo from '../assets/images/yandex-market-sign-logo.svg'
import leroyLogo from '../assets/images/leroy-merlin-logo.svg'

const MarketplaceCard = ({ logo, name, features, special }) => {
  return (
    <div className="bg-white rounded-xl p-6 text-center shadow-card">
      {logo ? (
        <img src={logo} alt={name} className="h-12 mx-auto mb-4 object-contain" />
      ) : (
        <div className="w-16 h-16 bg-orange/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <div className="w-8 h-8 rounded-full bg-orange/20"></div>
        </div>
      )}
      <h3 className="text-darkBlue font-bold mb-2">{name}</h3>
      <div className="space-y-1 text-sm">
        <p className="text-orange font-semibold">FBO/FBS</p>
        {features.map((feature, idx) => (
          <p key={idx} className="text-gray-500">{feature}</p>
        ))}
        {special && <p className="text-gray-500">{special}</p>}
      </div>
    </div>
  )
}

const Marketplaces = () => {
  const marketplaces = [
    {
      logo: wbLogo,
      name: "WILDBERRIES",
      features: ["Автоматический обмен данных", "Доставка в Коледино, Электросталь"]
    },
    {
      logo: ozonLogo,
      name: "ОЗОН",
      features: ["24/7 приём товара", "Видеофиксация отправок"]
    },
    {
      logo: yandexLogo,
      name: "ЯНДЕКС.МАРКЕТ",
      features: ["Автопоступление заказов", "Доставка в Софьино"]
    },
    {
      logo: leroyLogo,
      name: "ЛЕРУА МЕРЛЕН",
      features: [],
      special: "Работаем по запросу"
    }
  ]

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tighter text-darkBlue">
            Мы работаем <span className="text-orange">с</span>
          </h2>
        </div>
        
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          {marketplaces.map((mp, index) => (
            <MarketplaceCard key={index} {...mp} />
          ))}
        </div>
        
        <div className="text-center">
          <p className="text-orange font-bold mb-2">И ЛЮБЫЕ ДРУГИЕ МП</p>
          <p className="text-gray-500 text-sm max-w-2xl mx-auto">
            Обмен данными полностью автоматизирован: заказ приходит → сразу в систему → упаковка → отправка в день заказа
          </p>
        </div>
      </div>
    </section>
  )
}

export default Marketplaces
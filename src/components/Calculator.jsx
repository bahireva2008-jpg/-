import { useState } from 'react'
import { Calculator as CalcIcon, Package, ShoppingBag, Box, TrendingUp } from 'lucide-react'

const Calculator = () => {
  const [productType, setProductType] = useState('')
  const [ordersCount, setOrdersCount] = useState('')
  const [packageSize, setPackageSize] = useState('')

  const calculatePrice = () => {
    let basePrice = 0
    if (ordersCount) basePrice = parseInt(ordersCount) * 15
    if (packageSize) {
      const size = parseInt(packageSize)
      if (size > 10000) basePrice += 5000
      else if (size > 5000) basePrice += 3000
    }
    if (productType === 'electronics') basePrice += 2000
    if (productType === 'clothes') basePrice += 1000
    return basePrice
  }

  const totalPrice = calculatePrice()

  const productTypes = [
    { value: 'clothes', label: 'Одежда', icon: ShoppingBag },
    { value: 'shoes', label: 'Обувь', icon: Package },
    { value: 'electronics', label: 'Электроника', icon: Box },
    { value: 'cosmetics', label: 'Косметика', icon: Package },
    { value: 'other', label: 'Другое', icon: Box }
  ]

  return (
    <section id="calculator" className="py-20 bg-darkBlue">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-2 mb-4">
            <CalcIcon className="w-4 h-4 text-orange" />
            <span className="text-orange text-sm font-medium">Калькулятор</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white">Сделать расчет</h2>
          <p className="text-white/60 mt-2">Рассчитайте стоимость за 1 минуту</p>
        </div>
        
        <div className="bg-white rounded-2xl overflow-hidden">
          <div className="p-8">
            <div className="space-y-6">
              <div>
                <label className="block text-darkBlue font-semibold mb-3">Что вы продаёте?</label>
                <div className="flex flex-wrap gap-2">
                  {productTypes.map((type) => (
                    <button
                      key={type.value}
                      onClick={() => setProductType(type.value)}
                      className={`px-4 py-2 rounded-lg border transition-all ${
                        productType === type.value
                          ? 'bg-orange text-white border-orange'
                          : 'border-gray-200 text-dark hover:border-orange'
                      }`}
                    >
                      {type.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-darkBlue font-semibold mb-3">Сколько заказов в месяц?</label>
                <input
                  type="number"
                  value={ordersCount}
                  onChange={(e) => setOrdersCount(e.target.value)}
                  placeholder="500"
                  className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-orange"
                />
              </div>

              <div>
                <label className="block text-darkBlue font-semibold mb-3">Средний размер заказа (см³)</label>
                <input
                  type="number"
                  value={packageSize}
                  onChange={(e) => setPackageSize(e.target.value)}
                  placeholder="L × W × H"
                  className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-orange"
                />
              </div>

              {totalPrice > 0 && (
                <div className="mt-6 pt-6 border-t border-orange/20">
                  <div className="text-center mb-6">
                    <p className="text-gray-500 text-sm">ВАША ПРИМЕРНАЯ СТОИМОСТЬ</p>
                    <p className="text-4xl font-bold text-darkBlue">{totalPrice.toLocaleString()} ₽/месяц</p>
                  </div>
                  
                  <div className="space-y-2 text-sm mb-6">
                    <div className="flex justify-between py-2 border-b border-gray-100">
                      <span className="text-gray-500">Обработка:</span>
                      <span className="text-dark font-medium">{Math.floor(totalPrice * 0.3).toLocaleString()} ₽</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-gray-100">
                      <span className="text-gray-500">Упаковка:</span>
                      <span className="text-dark font-medium">{Math.floor(totalPrice * 0.25).toLocaleString()} ₽</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-gray-100">
                      <span className="text-gray-500">Хранение:</span>
                      <span className="text-dark font-medium">{Math.floor(totalPrice * 0.2).toLocaleString()} ₽</span>
                    </div>
                    <div className="flex justify-between py-2">
                      <span className="text-gray-500">Отправка:</span>
                      <span className="text-dark font-medium">{Math.floor(totalPrice * 0.25).toLocaleString()} ₽</span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <button className="flex-1 border border-darkBlue text-darkBlue px-4 py-2.5 rounded-lg font-medium hover:bg-darkBlue hover:text-white transition-all">
                      Уточнить детали
                    </button>
                    <button className="flex-1 bg-orange text-white px-4 py-2.5 rounded-lg font-medium hover:bg-orange/90 transition-all">
                      Получить КП
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Calculator
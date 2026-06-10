import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'

const AccordionItem = ({ question, answer, isOpen, onClick }) => {
  return (
    <div className="border-b border-gray-100">
      <button
        className="w-full py-5 px-0 flex justify-between items-center text-left"
        onClick={onClick}
      >
        <span className="text-darkBlue font-semibold text-base md:text-lg pr-4">{question}</span>
        {isOpen ? (
          <ChevronUp className="w-5 h-5 text-orange shrink-0" />
        ) : (
          <ChevronDown className="w-5 h-5 text-orange shrink-0" />
        )}
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-96 opacity-100 mb-5' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="text-gray-500 text-sm md:text-base leading-relaxed">
          {answer}
        </div>
      </div>
    </div>
  )
}

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null)

  const faqs = [
    {
      question: "Что такое фулфилмент 3PL?",
      answer: "Это когда компания берёт на себя всю логистику другого бизнеса. Мы храним товар на складе, принимаем поставки, упаковываем заказы, собираем, маркируем, отправляем покупателям или на склады маркетплейсов, обрабатываем возвраты. Вы только продаёте, а мы делаем всё остальное."
    },
    {
      question: "Как быстро можно подключиться?",
      answer: "За 3 дня. Подписываете договор → наше IT берет интеграцию → на 4-й день уже обрабатываем первые заказы."
    },
    {
      question: "Какие маркетплейцы поддерживаете?",
      answer: "WB, ОЗОН, Яндекс.Маркет, Леруа Мерлен. И любые другие по договоренности. Обмен данных 100% автоматизирован. Работаем и с FBO и с FBS заказами."
    },
    {
      question: "Есть ли минимальный объем заказов?",
      answer: "Нет. Берем от 1 заказа в день. Но смысл появляется с объема 50+/месяц."
    },
    {
      question: "Как считается стоимость хранения?",
      answer: "По дням и квадратным метрам. Прозрачный расчет. Калькулятор считает автоматически."
    },
    {
      question: "Что если товар повредится?",
      answer: "Видеофиксация на каждом этапе — доказательство. Страховка включена в цену для крупных объемов."
    },
    {
      question: "Можно ли посмотреть видео, как работает система?",
      answer: "Да! Клиенты видят видео каждого своего заказа в личном кабинете. Плюс примеры на сайте."
    },
    {
      question: "Как работает ваша система с возвратами?",
      answer: "Мы обрабатываем возвраты сами. CRM отслеживает, видеофиксация — доказательство для МП."
    }
  ]

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="py-20">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tighter text-darkBlue">
            Частые <span className="text-orange">вопросы</span>
          </h2>
        </div>
        
        <div className="bg-white rounded-xl shadow-card">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === index}
              onClick={() => toggle(index)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQ
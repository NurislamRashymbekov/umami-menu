import { Link } from 'react-router-dom'
import { deliveryPrice, freeDeliveryFrom } from '../data/delivery'
import { Bike } from 'lucide-react'

export default function Delivery() {
  return (
    <section className="panel mx-auto my-12 max-w-xl space-y-5">
      <Bike size={40} className="text-brand" />
      <h1 className="text-3xl">Доставка по Бишкеку</h1>
      <p>Ежедневно с 10:00 до 22:00. Обычно курьер приезжает за 30–45 минут.</p>
      <p>
        Доставка стоит {deliveryPrice} сом. Для заказов от{' '}
        {freeDeliveryFrom.toLocaleString('ru-RU')} сом — бесплатно.
      </p>
      <p className="muted">
        Это учебное меню. Можно собрать корзину и узнать стоимость заказа. Оплата и отправка курьера
        не предусмотрены.
      </p>
      <Link className="primary" to="/#menu">
        Открыть меню
      </Link>
    </section>
  )
}

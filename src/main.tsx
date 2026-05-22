import { createRoot } from 'react-dom/client';
import { FormEvent, useState } from 'react';
import {
  ArrowRight,
  Bath,
  BrickWall,
  Building2,
  Check,
  Hammer,
  Home,
  Leaf,
  Mail,
  MapPin,
  Phone,
  Quote,
  Ruler,
  ShieldCheck,
  Star,
  Trees,
  Wrench,
} from 'lucide-react';
import './styles.css';

const services = [
  {
    icon: Home,
    title: 'Дома под ключ',
    price: 'от 58 000 ₽/м²',
    text: 'Проект, фундамент, коробка, кровля, инженерия и чистовая отделка в одном графике.',
  },
  {
    icon: Bath,
    title: 'Бани и гостевые дома',
    price: 'от 1,8 млн ₽',
    text: 'Теплые парные, моечные, комнаты отдыха и террасы с правильной вентиляцией.',
  },
  {
    icon: Hammer,
    title: 'Пристройки и реконструкция',
    price: 'от 36 000 ₽/м²',
    text: 'Расширяем площадь, усиливаем конструктив, обновляем фасады и кровлю.',
  },
];

const materials = [
  { icon: Trees, title: 'Клееный и профилированный брус', text: 'Стабильная геометрия, теплый контур и выразительная фактура дерева.' },
  { icon: BrickWall, title: 'Газобетон и кирпич', text: 'Надежные стены для круглогодичного проживания и спокойной эксплуатации.' },
  { icon: ShieldCheck, title: 'Металлочерепица и фальц', text: 'Кровельные решения с гарантией, снегозадержанием и водосточной системой.' },
  { icon: Leaf, title: 'Эко-утеплители', text: 'Минеральная вата, древесное волокно и пароизоляция под климат участка.' },
];

const reviews = [
  {
    name: 'Илья и Марина',
    project: 'Дом 142 м², терраса и навес',
    text: 'Понравилось, что смета не расползалась каждую неделю. По срокам попали почти день в день, а сложные узлы объясняли простым языком.',
  },
  {
    name: 'Александр',
    project: 'Баня 6x8 с комнатой отдыха',
    text: 'Парная держит тепло отлично, вентиляция работает как надо. Видно, что команда не просто строит, а думает о том, как этим будут пользоваться.',
  },
  {
    name: 'Ольга',
    project: 'Реконструкция дачного дома',
    text: 'Старый дом аккуратно усилили, заменили крышу и сделали теплую пристройку. На участке после работ оставили порядок.',
  },
];

function App() {
  const [isSent, setIsSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSent(true);
  }

  return (
    <main>
      <section className="hero">
        <nav className="nav" aria-label="Главная навигация">
          <a className="brand" href="#top" aria-label="Домовой Артель">
            <Building2 size={26} />
            <span>Домовой Артель</span>
          </a>
          <div className="navLinks">
            <a href="#services">Услуги</a>
            <a href="#materials">Материалы</a>
            <a href="#reviews">Отзывы</a>
            <a href="#contact">Контакты</a>
          </div>
          <a className="navPhone" href="tel:+78005553535">
            <Phone size={18} />
            <span>8 800 555-35-35</span>
          </a>
        </nav>

        <div className="heroContent" id="top">
          <p className="eyebrow">Строим с 2012 года</p>
          <h1>Дома, бани и теплые пространства для жизни за городом</h1>
          <p className="heroText">
            Берем на себя проектирование, смету, материалы, строительство и контроль качества. Работаем с деревом,
            камнем и комбинированными технологиями под ваш участок и бюджет.
          </p>
          <div className="heroActions">
            <a className="primaryButton" href="#contact">
              Рассчитать проект
              <ArrowRight size={20} />
            </a>
            <a className="secondaryButton" href="#services">Посмотреть цены</a>
          </div>
        </div>
      </section>

      <section className="section services" id="services">
        <div className="sectionHeader">
          <p className="eyebrow">Описание и стоимость</p>
          <h2>Подбираем формат строительства под задачу</h2>
        </div>
        <div className="serviceGrid">
          {services.map((service) => (
            <article className="serviceCard" key={service.title}>
              <service.icon className="cardIcon" size={30} />
              <h3>{service.title}</h3>
              <strong>{service.price}</strong>
              <p>{service.text}</p>
            </article>
          ))}
        </div>
        <div className="processBand">
          <div>
            <Ruler size={28} />
            <span>Бесплатный выезд инженера на участок</span>
          </div>
          <div>
            <Wrench size={28} />
            <span>Фиксируем этапы и материалы в договоре</span>
          </div>
          <div>
            <Check size={28} />
            <span>Гарантия на работы до 5 лет</span>
          </div>
        </div>
      </section>

      <section className="section materials" id="materials">
        <div className="sectionHeader">
          <p className="eyebrow">Материалы</p>
          <h2>Собираем дом из проверенных решений</h2>
        </div>
        <div className="materialGrid">
          {materials.map((material) => (
            <article className="materialItem" key={material.title}>
              <material.icon size={30} />
              <div>
                <h3>{material.title}</h3>
                <p>{material.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section reviews" id="reviews">
        <div className="sectionHeader">
          <p className="eyebrow">Отзывы</p>
          <h2>Клиенты ценят понятную смету и спокойный процесс</h2>
        </div>
        <div className="reviewGrid">
          {reviews.map((review) => (
            <article className="reviewCard" key={review.name}>
              <Quote className="quoteIcon" size={32} />
              <div className="stars" aria-label="5 из 5">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} size={17} fill="currentColor" />
                ))}
              </div>
              <p>{review.text}</p>
              <footer>
                <strong>{review.name}</strong>
                <span>{review.project}</span>
              </footer>
            </article>
          ))}
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="contactInfo">
          <p className="eyebrow">Обратная связь</p>
          <h2>Расскажите о будущем доме</h2>
          <p>
            Оставьте контакты, и инженер свяжется с вами, уточнит площадь, участок, материалы и подготовит первичный
            расчет.
          </p>
          <div className="contactRows">
            <a href="tel:+78005553535"><Phone size={20} />8 800 555-35-35</a>
            <a href="mailto:hello@dom-artel.ru"><Mail size={20} />hello@dom-artel.ru</a>
            <span><MapPin size={20} />Выезд по региону и соседним областям</span>
          </div>
        </div>
        <form className="contactForm" onSubmit={handleSubmit}>
          <label>
            Имя
            <input type="text" name="name" placeholder="Алексей" required />
          </label>
          <label>
            Телефон
            <input type="tel" name="phone" placeholder="+7 (___) ___-__-__" required />
          </label>
          <label>
            Что строим
            <select name="project">
              <option>Дом под ключ</option>
              <option>Баня</option>
              <option>Пристройка</option>
              <option>Реконструкция</option>
            </select>
          </label>
          <label>
            Комментарий
            <textarea name="message" rows={4} placeholder="Площадь, участок, желаемые материалы" />
          </label>
          <button type="submit">
            {isSent ? 'Заявка отправлена' : 'Получить расчет'}
            <ArrowRight size={20} />
          </button>
          {isSent && <p className="formNote">Спасибо! Мы свяжемся с вами и подготовим первичный расчет.</p>}
        </form>
      </section>
    </main>
  );
}

createRoot(document.getElementById('root')!).render(<App />);

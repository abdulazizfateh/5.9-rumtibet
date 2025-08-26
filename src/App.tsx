import React from "react";
import image1 from "./assets/image-1.png"
import image2 from "./assets/image-2.jpg"
import image3 from "./assets/image-3.jpg"
import image4 from "./assets/image-4.png"
import image5 from "./assets/image-5.png"
import image6 from "./assets/image-6.png"
import image7 from "./assets/image-7.png"
import image8 from "./assets/image-8.png"
import image9 from "./assets/image-9.png"
import { FaShieldAlt, FaStar, FaTag, FaUsers } from "react-icons/fa";
import { BiBadge } from "react-icons/bi";

const HeroSection = () => {
  const blogPosts = [
    {
      id: 1,
      title: "Красивая Италия, какая она в реальности?",
      description:
        "Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.",
      date: "01/04/2023",
      image: image6
    },
    {
      id: 2,
      title: "Долой сомнения! Весь мир открыт для вас!",
      description:
        "Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации ... независимые способы соответствующих усл...",
      date: "01/04/2023",
      image: image7
    },
    {
      id: 3,
      title: "Как подготовиться к путешествию в одиночку?",
      description: "Для современного мира базовый вектор развития предполагает.",
      date: "01/04/2023",
      image: image8,
    },
    {
      id: 4,
      title: "Индия ... летим?",
      description: "Для современного мира базовый.",
      date: "01/04/2023",
      image: image9,
    },
  ]
  return (
    <>
      <div className='relative w-full h-screen bg-cover bg-center bg-[url("./assets/hero-bg.jpg")]'>
        <div className="absolute inset-0 bg-opacity-40"></div>

        <header className="absolute top-0 left-0 w-full flex justify-between items-center px-8 py-4 z-10">
          <div className="text-white font-bold text-xl">РУМТИБЕТ</div>
          <nav className="hidden md:flex gap-6 text-white">
            <a href="#" className="hover:text-gray-300">Главная</a>
            <a href="#" className="hover:text-gray-300">Про туры</a>
            <a href="#" className="hover:text-gray-300">Партнеры</a>
            <a href="#" className="hover:text-gray-300">Стоимость</a>
            <a href="#" className="hover:text-gray-300">Блог</a>
            <a href="#" className="hover:text-gray-300">Контакты</a>
          </nav>
          <button className="bg-teal-800 text-white px-4 py-2 rounded-lg hover:bg-teal-900">
            Консультация
          </button>
        </header>

        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white max-w-3xl">
            НАСЛАДИСЬ ПРОГУЛКОЙ В ГОРАХ С КОМАНДОЙ ЕДИНОМЫШЛЕННИКОВ
          </h1>

          <div className="bg-white rounded-lg shadow-lg mt-8 p-6 w-full max-w-4xl grid grid-cols-1 md:grid-cols-4 gap-4">
            <select className="border border-gray-300 rounded-md px-3 py-2">
              <option>Локация для тура</option>
            </select>
            <input
              type="date"
              className="border border-gray-300 rounded-md px-3 py-2"
            />
            <select className="border border-gray-300 rounded-md px-3 py-2">
              <option>Участники</option>
            </select>
            <button className="bg-teal-800 text-white py-2 px-4 rounded-md hover:bg-teal-900">
              Найти программу
            </button>
          </div>
        </div>
      </div>
      <div className="min-h-screen py-20 bg-gray-50 p-6 container mx-auto">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8">
          <div className="w-full md:w-1/2">
            <img src={image1} alt="Header Image" className="rounded-lg shadow-lg" />
          </div>
          <div className="w-full md:w-1/2 mt-4 md:mt-0 md:pl-6">
            <h2 className="text-xl font-bold text-gray-800">Исследуйте все горные массивы</h2>
            <p className="text-gray-600 mt-2">Мир вместе с нами. Египет, Турция, Тунис, ОАЭ, Болгария, Черногория, Кипр, Греция, Италия, Испания, Португалия, Мальта, Хорватия, Франция, Швейцария, Австрия, Чехия, Венгрия, Польша, Словакия, Словения, Румыния, Сербия.</p>
            <button className="mt-4 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">Приватная туа</button>
          </div>
        </div>
      </div>
      <div className="min-h-screen bg-gray-50 p-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left Content */}
            <div className="space-y-8">
              {/* Header */}
              <div className="space-y-4">
                <p className="text-yellow-500 font-medium text-sm uppercase tracking-wide">наше предложение</p>
                <h1 className="text-4xl font-bold text-gray-900 leading-tight">Лучшие программы для тебя</h1>
                <p className="text-gray-600 text-lg leading-relaxed">
                  Его корни уходят в один фрагмент классической латыни 45 года н.э., то есть более двух тысячелетий назад.
                  Ричард МакКлинток, профессор латыни из колледжа.
                </p>
              </div>

              {/* Features */}
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center">
                    <FaUsers className="w-6 h-6 text-teal-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Опытный гид</h3>
                    <p className="text-gray-600 leading-relaxed">
                      Для современного мира базовый вектор развития предполагает независимые способы реализации
                      соответствующих условий активизации.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <FaShieldAlt className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Безопасный поход</h3>
                    <p className="text-gray-600 leading-relaxed">
                      Для современного мира базовый вектор развития предполагает независимые способы реализации
                      соответствующих условий активизации.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                    <FaTag className="w-6 h-6 text-yellow-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Лояльные цены</h3>
                    <p className="text-gray-600 leading-relaxed">
                      Для современного мира базовый вектор развития предполагает независимые способы реализации
                      соответствующих условий активизации.
                    </p>
                  </div>
                </div>
              </div>

              {/* CTA Button */}
              <button className="bg-teal-700 hover:bg-teal-800 text-white px-8 py-4 rounded-lg font-medium transition-colors duration-200">
                Стоимость программ
              </button>
            </div>

            {/* Right Images Grid */}
            <div className="">
              <div className="aspect-square rounded-2xl overflow-hidden">
                <img
                  src={image2}
                  alt="Turquoise lake canyon"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="min-h-screen bg-gray-50 p-8">
        <div className="max-w-7xl mx-auto">
          <div className="space-y-12">
            {/* Header */}
            <div className="text-center space-y-4">
              <p className="text-yellow-500 font-medium text-sm uppercase tracking-wide">по версии отдыхающих</p>
              <h2 className="text-4xl font-bold text-gray-900">Популярные направления</h2>
            </div>

            {/* Destination Cards */}
            <div className="grid md:grid-cols-3 gap-8">
              {/* Lake Card */}
              <div className="relative rounded-2xl overflow-hidden aspect-[4/5] group cursor-pointer">
                <img
                  src={image3}
                  alt="Озеро возле гор"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                {/* Rating */}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg px-2 py-1 flex items-center gap-1">
                  <FaStar className="w-3 h-3 text-yellow-500" />
                  <span className="text-sm font-medium text-gray-900">4.9</span>
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <div className="flex items-end justify-between">
                    <div>
                      <h3 className="text-xl font-bold mb-1">Озеро возле гор</h3>
                      <p className="text-white/80 text-sm">романтическое приключение</p>
                    </div>
                    <div className="text-right">
                      <span className="text-2xl font-bold">480 $</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Night Mountains Card */}
              <div className="relative rounded-2xl overflow-hidden aspect-[4/5] group cursor-pointer">
                <img
                  src={image4}
                  alt="Ночь в горах"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                {/* Rating */}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg px-2 py-1 flex items-center gap-1">
                  <FaStar className="w-3 h-3 text-yellow-500" />
                  <span className="text-sm font-medium text-gray-900">4.1</span>
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <div className="flex items-end justify-between">
                    <div>
                      <h3 className="text-xl font-bold mb-1">Ночь в горах</h3>
                      <p className="text-white/80 text-sm">в компании друзей</p>
                    </div>
                    <div className="text-right">
                      <span className="text-2xl font-bold">500 $</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Yoga Card */}
              <div className="relative rounded-2xl overflow-hidden aspect-[4/5] group cursor-pointer">
                <img
                  src={image5}
                  alt="Йога в горах"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                {/* Rating */}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg px-2 py-1 flex items-center gap-1">
                  <FaStar className="w-3 h-3 text-yellow-500" />
                  <span className="text-sm font-medium text-gray-900">5.0</span>
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <div className="flex items-end justify-between">
                    <div>
                      <h3 className="text-xl font-bold mb-1">Йога в горах</h3>
                      <p className="text-white/80 text-sm">для тех, кто заботится о себе</p>
                    </div>
                    <div className="text-right">
                      <span className="text-2xl font-bold">230 $</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <div className="text-center">
              <button className="bg-teal-700 hover:bg-teal-800 text-white px-8 py-4 rounded-lg font-medium transition-colors duration-200">
                Рейтинг направлений
              </button>
            </div>
          </div>
        </div>
      </div>


      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <p className="text-yellow-500 text-sm font-medium mb-2 uppercase tracking-wide">делимся впечатлениями</p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Блог о путешествиях</h2>
          </div>

          {/* Blog Posts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {blogPosts.map((post) => (
              <article
                key={post.id}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <div className="flex flex-col sm:flex-row">
                  {/* Image */}
                  <div className="sm:w-48 h-48 sm:h-auto flex-shrink-0">
                    <img src={post.image || "/placeholder.svg"} alt={post.title} className="w-full h-full object-cover" />
                  </div>

                  {/* Content */}
                  <div className="p-6 flex flex-col justify-between flex-1">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-3 leading-tight">{post.title}</h3>
                      <p className="text-gray-600 text-sm leading-relaxed mb-4">{post.description}</p>
                    </div>

                    {/* Footer */}
                    <div className="flex items-center justify-between">
                      <span className="text-yellow-500 text-sm font-medium">{post.date}</span>
                      <button className="text-gray-700 text-sm font-medium hover:text-gray-900 transition-colors">
                        читать статью
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* More Materials Button */}
          <div className="text-center">
            <button className="bg-slate-700 hover:bg-slate-800 text-white px-8 py-3 rounded-lg font-medium transition-colors duration-200">
              Другие материалы
            </button>
          </div>
        </div>
      </section>
      <footer className="bg-gradient-to-br from-teal-700 to-teal-900 text-white">
        {/* Main footer content */}
        <div className="container mx-auto px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Company Info Section */}
            <div className="space-y-6">
              <h3 className="text-xl font-semibold">{"Компания «РумТибет»"}</h3>
              <p className="text-sm leading-relaxed opacity-90">
                {
                  "Его корни уходят в один фрагмент классической латыни 45 года до н.э., что делает её более двух тысячелетий назад. Ричард МакКлинток, профессор латыни из колледжа Hampden-Sydney."
                }
              </p>

              <div className="space-y-2">
                <div className="text-sm">info@domain.com</div>
                <div className="text-sm">+7 (123) 456-78-90</div>
              </div>

              {/* Social Media Icons */}
              <div className="flex space-x-3">
                <div className="w-8 h-8 bg-white bg-opacity-20 rounded-full flex items-center justify-center hover:bg-opacity-30 transition-colors cursor-pointer">
                  <span className="text-sm font-bold">T</span>
                </div>
                <div className="w-8 h-8 bg-white bg-opacity-20 rounded-full flex items-center justify-center hover:bg-opacity-30 transition-colors cursor-pointer">
                  <span className="text-sm font-bold">VK</span>
                </div>
                <div className="w-8 h-8 bg-white bg-opacity-20 rounded-full flex items-center justify-center hover:bg-opacity-30 transition-colors cursor-pointer">
                  <span className="text-sm font-bold">P</span>
                </div>
                <div className="w-8 h-8 bg-white bg-opacity-20 rounded-full flex items-center justify-center hover:bg-opacity-30 transition-colors cursor-pointer">
                  <span className="text-sm font-bold">S</span>
                </div>
              </div>
            </div>

            {/* Services Section */}
            <div className="space-y-6">
              <h3 className="text-xl font-semibold">{"Наши услуги"}</h3>
              <ul className="space-y-3">
                <li className="flex items-center text-sm hover:text-yellow-300 transition-colors cursor-pointer">
                  <span className="mr-2">{"▷"}</span>
                  {"Прогулки в горы летом"}
                </li>
                <li className="flex items-center text-sm hover:text-yellow-300 transition-colors cursor-pointer">
                  <span className="mr-2">{"▷"}</span>
                  {"Зимние походы в горы"}
                </li>
                <li className="flex items-center text-sm hover:text-yellow-300 transition-colors cursor-pointer">
                  <span className="mr-2">{"▷"}</span>
                  {"Посещение храмов в горах"}
                </li>
                <li className="flex items-center text-sm hover:text-yellow-300 transition-colors cursor-pointer">
                  <span className="mr-2">{"▷"}</span>
                  {"Экстремальные виды туризма"}
                </li>
                <li className="flex items-center text-sm hover:text-yellow-300 transition-colors cursor-pointer">
                  <span className="mr-2">{"▷"}</span>
                  <span>{"Походы в джунглях Амазонии"}</span>
                  <BiBadge fontVariant="secondary" className="ml-2 text-xs bg-blue-500 text-white">
                    new
                  </BiBadge>
                </li>
                <li className="flex items-center text-sm hover:text-yellow-300 transition-colors cursor-pointer">
                  <span className="mr-2">{"▷"}</span>
                  {"Поездка в Африку"}
                </li>
              </ul>
            </div>

            {/* Travel Tips Section */}
            <div className="space-y-6">
              <h3 className="text-xl font-semibold">{"Важно для путешествий"}</h3>
              <ul className="space-y-3">
                <li className="flex items-center text-sm hover:text-yellow-300 transition-colors cursor-pointer">
                  <span className="mr-2">{"▷"}</span>
                  {"Как собрать в долгий поход?"}
                </li>
                <li className="flex items-center text-sm hover:text-yellow-300 transition-colors cursor-pointer">
                  <span className="mr-2">{"▷"}</span>
                  {"Жизненно важные предметы для похода"}
                </li>
                <li className="flex items-center text-sm hover:text-yellow-300 transition-colors cursor-pointer">
                  <span className="mr-2">{"▷"}</span>
                  {"Медицинская страховка, гарантии безопасности"}
                </li>
                <li className="flex items-center text-sm hover:text-yellow-300 transition-colors cursor-pointer">
                  <span className="mr-2">{"▷"}</span>
                  {"Если вы врач - загляните сюда"}
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom copyright section */}
        <div className="bg-slate-900 bg-opacity-50 py-4">
          <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-sm opacity-80">
            <div>{"ИП Константинопольский К.К., 2023"}</div>
            <div className="mt-2 md:mt-0">
              <a href="#" className="hover:text-yellow-300 transition-colors">
                {"Политика обработки персональных данных"}
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default React.memo(HeroSection);

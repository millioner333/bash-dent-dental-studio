export type Lang = "ru" | "en";
export const dict = {
  ru: {
    nav: { services: "Услуги", about: "О нас", reviews: "Отзывы", contacts: "Контакты", book: "Записаться" },
    hero: { tag: "Стоматология в Кумертау", title1: "Улыбка, которой", title2: "хочется делиться", text: "Современное лечение без боли и страха. Опытные врачи, цифровая диагностика и забота на каждом этапе.", cta: "Записаться на приём", call: "Позвонить" },
    stats: [["12+", "лет опыта"], ["8 000+", "довольных пациентов"], ["4.9★", "средняя оценка"], ["0", "боли при лечении"]],
    services: { title: "Наши услуги", sub: "Всё для здоровья ваших зубов — в одной клинике", items: [
      ["Терапия", "Лечение кариеса и каналов под микроскопом", "от 2 500 ₽"],
      ["Имплантация", "Импланты премиум-класса с гарантией", "от 35 000 ₽"],
      ["Отбеливание", "Безопасное отбеливание на 8 тонов", "от 12 000 ₽"],
      ["Ортодонтия", "Брекеты и элайнеры для детей и взрослых", "от 40 000 ₽"],
      ["Протезирование", "Коронки и виниры из керамики", "от 15 000 ₽"],
      ["Детская стоматология", "Бережный подход к маленьким пациентам", "от 1 500 ₽"],
    ] },
    about: { title: "Забота, которую чувствуешь", text: "«Баш Дент» — клиника, где лечение проходит спокойно и комфортно. Мы используем современное оборудование, стерильность по европейским стандартам и честный план лечения без навязанных услуг.", points: ["Цифровой рентген и 3D-диагностика", "Лечение под микроскопом", "Гарантия на все работы", "Рассрочка без переплат"] },
    reviews: { title: "Отзывы пациентов", items: [["Анна К.", "Впервые не боялась идти к стоматологу. Всё объяснили и сделали абсолютно безболезненно!"], ["Ильдар Р.", "Поставил импланты — результат отличный. Спасибо врачам за профессионализм."], ["Марина С.", "Водим сюда детей. Врачи находят подход, ребёнок сам просится на приём."]] },
    form: { title: "Запись на приём", sub: "Оставьте заявку — администратор перезвонит в течение 15 минут", name: "Ваше имя", phone: "Телефон", service: "Услуга", choose: "Выберите услугу", message: "Комментарий (необязательно)", captcha: "Проверка: сколько будет", submit: "Отправить заявку", sending: "Отправляем…", ok: "Спасибо! Мы скоро свяжемся с вами.", errCaptcha: "Неверный ответ на проверку", errSend: "Не удалось отправить. Позвоните нам, пожалуйста.", errFields: "Проверьте имя и телефон", errConsent: "Отметьте согласие на обработку данных", consent1: "Я даю согласие", consent2: "на обработку моего имени, телефона и комментария для записи на приём и обратного звонка администратора, на условиях", policy: "Политики конфиденциальности", consent3: "Согласие можно", withdraw: "отозвать в любой момент" },
    contacts: { title: "Контакты", address: "г. Кумертау, ул. Ленина, 10", hours: "Пн–Сб: 9:00–20:00, Вс: выходной", phone: "+7 (347) 000-00-00" },
    footer: "Стоматологическая клиника «Баш Дент», Кумертау",
  },
  en: {
    nav: { services: "Services", about: "About", reviews: "Reviews", contacts: "Contacts", book: "Book now" },
    hero: { tag: "Dental clinic in Kumertau", title1: "A smile you", title2: "want to share", text: "Modern, painless, fear-free treatment. Experienced dentists, digital diagnostics and care at every step.", cta: "Book an appointment", call: "Call us" },
    stats: [["12+", "years of experience"], ["8,000+", "happy patients"], ["4.9★", "average rating"], ["0", "pain during treatment"]],
    services: { title: "Our services", sub: "Everything for healthy teeth — in one clinic", items: [
      ["Therapy", "Cavity and root canal treatment under a microscope", "from 2,500 ₽"],
      ["Implants", "Premium implants with warranty", "from 35,000 ₽"],
      ["Whitening", "Safe whitening up to 8 shades", "from 12,000 ₽"],
      ["Orthodontics", "Braces and aligners for kids and adults", "from 40,000 ₽"],
      ["Prosthetics", "Ceramic crowns and veneers", "from 15,000 ₽"],
      ["Pediatric dentistry", "Gentle care for little patients", "from 1,500 ₽"],
    ] },
    about: { title: "Care you can feel", text: "Bash Dent is a clinic where treatment is calm and comfortable. Modern equipment, European sterility standards and an honest treatment plan with no upselling.", points: ["Digital X-ray and 3D diagnostics", "Microscope-assisted treatment", "Warranty on all work", "Interest-free installments"] },
    reviews: { title: "Patient reviews", items: [["Anna K.", "For the first time I wasn't afraid of the dentist. Everything was explained and completely painless!"], ["Ildar R.", "Got implants — excellent result. Thanks to the doctors for their professionalism."], ["Marina S.", "We bring our kids here. The doctors find an approach, and my child asks to come back."]] },
    form: { title: "Book an appointment", sub: "Leave a request — our administrator will call you back within 15 minutes", name: "Your name", phone: "Phone", service: "Service", choose: "Choose a service", message: "Comment (optional)", captcha: "Quick check: what is", submit: "Send request", sending: "Sending…", ok: "Thank you! We'll contact you soon.", errCaptcha: "Wrong answer to the check", errSend: "Couldn't send. Please call us.", errFields: "Please check your name and phone", errConsent: "Please tick the consent box", consent1: "I consent to", consent2: "processing my name, phone and comment to book an appointment and receive a call back from the administrator, under the", policy: "Privacy policy", consent3: "You can", withdraw: "withdraw consent at any time" },
    contacts: { title: "Contacts", address: "10 Lenina St, Kumertau", hours: "Mon–Sat: 9:00–20:00, Sun: closed", phone: "+7 (347) 000-00-00" },
    footer: "Bash Dent dental clinic, Kumertau",
  },
} as const;

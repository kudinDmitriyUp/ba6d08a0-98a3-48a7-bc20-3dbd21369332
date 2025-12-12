"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import HeroGlobe from '@/components/sections/hero/HeroGlobe';
import MediaSplitAbout from '@/components/sections/about/MediaSplitAbout';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import ContactMedia from '@/components/sections/contact/ContactMedia';
import FooterBaseSocial from '@/components/sections/footer/FooterBaseSocial';
import { Coffee, Instagram, Facebook, Twitter } from 'lucide-react';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="expand-hover"
      defaultTextAnimation="background-highlight"
      borderRadius="rounded"
      contentWidth="large"
      sizing="largeSizeMediumTitles"
      background="dotGrid"
      cardStyle="gradient-subtle"
      primaryButtonStyle="gradient"
      secondaryButtonStyle="radial-glow"
      headingFontWeight="bold"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          brandName="Кавовня"
          logoSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1765549579907-v5r86eix.jpg"
          logoAlt="Кавовня logo"
          navItems={[
            { name: "Про нас", id: "about" },
            { name: "Меню", id: "menu" },
            { name: "Контакти", id: "contact" }
          ]}
          button={{
            text: "Замовити",
            href: "contact"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroGlobe
          title="Ласкаво просимо до Кавовні"
          description="Найкращий спеціальна кава та теплий простір для спілкування у серці нашого міста. Відкриймо день з чашечки справжньої кави."
          tag="Місцева кавовня"
          tagIcon={Coffee}
          buttons={[
            { text: "Переглянути меню", href: "menu" },
            { text: "Зв'язатися з нами", href: "contact" }
          ]}
          ariaLabel="Героїчний розділ кавовні"
        />
      </div>

      <div id="about" data-section="about">
        <MediaSplitAbout
          title="Наша історія"
          description="Кавовня була заснована з простою місією: створити теплий куточок, де кожен гість почувався б як вдома. Ми обираємо лише найкращі кавові зерна від локальних постачальників та готуємо кожну чашку з любов'ю та турботою. Більше ніж просто кава – це місце для спілкування, творчості та миру."
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1765549581493-lo4xnx3z.jpg"
          imageAlt="Барista готує каву"
          imagePosition="right"
          useInvertedBackground="noInvert"
          buttons={[
            { text: "Дізнатися більше", href: "#" }
          ]}
        />
      </div>

      <div id="menu" data-section="menu">
        <ProductCardThree
          title="Наше меню"
          description="Виберіть вашу улюблену каву з нашої спеціальної колекції"
          textboxLayout="default"
          products={[
            {
              id: "1",
              name: "Еспресо",
              price: "45₴",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1765549582440-gb17iqi7.jpg",
              imageAlt: "Чашка еспресо"
            },
            {
              id: "2",
              name: "Капучино",
              price: "65₴",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1765549583196-r5py4tvp.jpg",
              imageAlt: "Капучино з латте-артом"
            },
            {
              id: "3",
              name: "Пастрі та випічка",
              price: "35₴",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1765549584069-3j0po24f.jpg",
              imageAlt: "Свіжа пастрі"
            }
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          containerStyle="default"
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardFive
          title="Що кажуть наші гості"
          description="Прочитайте відгуки від людей, які полюбили нашу кавовню"
          textboxLayout="default"
          useInvertedBackground="noInvert"
          testimonials={[
            {
              id: "1",
              name: "Ольга Петренко, Студентка",
              date: "Date: 15 November 2024",
              title: "Найкраще місце для навчання",
              quote: "Я приходжу сюди кожен день. Кава найкраща в місті, а атмосфера просто чарівна. Дякую за теплий прием!",
              tag: "Постійна гостя",
              avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1765549585001-phbtslls.jpg"
            },
            {
              id: "2",
              name: "Максим Коваленко, Дизайнер",
              date: "Date: 10 November 2024",
              title: "Ідеальне місце для творчості",
              quote: "Гарна музика, комфортні місця, чудова кава. Це місце натхнення для мого творчого процесу.",
              tag: "Частий відвідувач",
              avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1765549585770-d924uda6.jpg"
            },
            {
              id: "3",
              name: "Ірина Сидоренко, Письменниця",
              date: "Date: 5 November 2024",
              title: "Друге мое дім",
              quote: "Кавовня – це місце, де я написала більшість своєї книги. Персонал дуже уважний і любить те, що він робить.",
              tag: "Творча особистість",
              avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1765549586487-dbnjo1k5.jpg"
            },
            {
              id: "4",
              name: "Денис Романов, Бізнесмен",
              date: "Date: 1 November 2024",
              title: "Ідеальне місце для зустрічей",
              quote: "Часто проводжу зустрічі зі своєю командою тут. Спокійна атмосфера, хороша кава – це все, що треба.",
              tag: "Діловий гість",
              avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1765549587315-0100ocon.jpg"
            }
          ]}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqSplitText
          sideTitle="Часто задавані запитання"
          sideDescription="Все, що вам потрібно знати про нашу кавовню"
          useInvertedBackground="noInvert"
          textPosition="left"
          faqs={[
            {
              id: "1",
              title: "Який режим роботи кавовні?",
              content: "Ми відкриті з 7:00 до 22:00 кожен день тижня. За вихідні – з 8:00 до 23:00."
            },
            {
              id: "2",
              title: "Чи є у вас Wi-Fi?",
              content: "Так, безкоштовний Wi-Fi доступний для всіх наших гостей. Просто попросіть пароль у персоналу."
            },
            {
              id: "3",
              title: "Чи можна замовити каву?",
              content: "Так, ми приймаємо замовлення по телефону та через наші соціальні мережі. Мінімальне замовлення – 100₴."
            },
            {
              id: "4",
              title: "Які способи оплати ви приймаєте?",
              content: "Ми приймаємо готівку, карти та мобільні платежі (Apple Pay, Google Pay)."
            },
            {
              id: "5",
              title: "Чи можна приносити своїх домашніх тварин?",
              content: "Так, маленькі домашні тварини вітаються в нашому закладі. Просимо просто повідомити персонал."
            }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactMedia
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1765549588362-2spq06li.jpg"
          imageAlt="Фасад кавовні"
          useInvertedBackground="noInvert"
          buttons={[
            { text: "Відправити повідомлення", href: "#" }
          ]}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBaseSocial
          logoText="Кавовня"
          description="Ми створюємо спеціальні моменти з кожною чашечкою кави. Приєднуйтесь до нашої сім'ї кавогурманів."
          copyrightText="© 2025 Кавовня | Локальна кавовня України"
          columns={[
            {
              title: "Про нас",
              items: [
                { label: "Наша історія", href: "about" },
                { label: "Команда", href: "#" },
                { label: "Кар'єра", href: "#" }
              ]
            },
            {
              title: "Контакти",
              items: [
                { label: "Телефон: +38 (0XX) XXX-XX-XX", href: "#" },
                { label: "Email: info@kavovna.ua", href: "#" },
                { label: "Адреса: вул. Кавова, 42", href: "#" }
              ]
            },
            {
              title: "Документи",
              items: [
                { label: "Умови використання", href: "#" },
                { label: "Політика конфіденційності", href: "#" }
              ]
            }
          ]}
          socialLinks={[
            { icon: Instagram, href: "https://instagram.com", ariaLabel: "Instagram" },
            { icon: Facebook, href: "https://facebook.com", ariaLabel: "Facebook" },
            { icon: Twitter, href: "https://twitter.com", ariaLabel: "Twitter" }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}
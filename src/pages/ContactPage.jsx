import React from 'react';
import ContactForm from '../components/ContactForm';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const INFO_CARDS = [
  {
    icon: <MapPin className="w-6 h-6 text-blue-600" />,
    bg: 'bg-blue-50',
    title: 'Adres',
    lines: ['Örnek Mah. Demo Cad. No:1', 'İstanbul, Türkiye'],
  },
  {
    icon: <Phone className="w-6 h-6 text-orange-500" />,
    bg: 'bg-orange-50',
    title: 'Telefon',
    lines: ['+90 212 000 00 00', 'Hafta içi 09:00 – 18:00'],
  },
  {
    icon: <Mail className="w-6 h-6 text-violet-600" />,
    bg: 'bg-violet-50',
    title: 'E-posta',
    lines: ['info@orgacontrol.com.tr', 'Kurumsal sorular için'],
  },
  {
    icon: <Clock className="w-6 h-6 text-teal-600" />,
    bg: 'bg-teal-50',
    title: 'Çalışma Saatleri',
    lines: ['Pzt – Cum: 09:00 – 18:00', 'Cmt – Paz: Kapalı'],
  },
];

const ContactPage = () => (
  <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-orange-50">

    {/* ── Hero ── */}
    <section className="pt-32 pb-12 px-4 text-center">
      <span className="inline-block px-4 py-1.5 bg-blue-100 text-blue-700 text-xs font-bold uppercase tracking-widest rounded-full mb-4">
        İletişim
      </span>
      <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4 leading-tight">
        Size Nasıl{' '}
        <span className="bg-gradient-to-r from-blue-600 to-orange-500 bg-clip-text text-transparent">
          Yardımcı Olalım?
        </span>
      </h1>
      <p className="max-w-xl mx-auto text-gray-500 text-lg">
        Kurumunuza özel çözümler için bizimle iletişime geçin. Ekibimiz en kısa
        sürede size dönüş yapacaktır.
      </p>
    </section>

    {/* ── Bilgi Kartları ── */}
    <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-10">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {INFO_CARDS.map((card) => (
          <div
            key={card.title}
            className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex flex-col gap-3 hover:shadow-md transition-shadow duration-200"
          >
            <div className={`w-12 h-12 ${card.bg} rounded-xl flex items-center justify-center flex-shrink-0`}>
              {card.icon}
            </div>
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">
                {card.title}
              </p>
              {card.lines.map((line, i) => (
                <p key={i} className={`text-sm ${i === 0 ? 'font-semibold text-gray-800' : 'text-gray-400'}`}>
                  {line}
                </p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>

    {/* ── İletişim Formu ── */}
    <ContactForm />
  </div>
);

export default ContactPage;

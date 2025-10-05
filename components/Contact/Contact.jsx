import React from 'react';
import { FaPlane, FaHotel, FaMapMarkedAlt, FaUsers } from 'react-icons/fa';

function Contact() {
  return (
    <div className="bg-orange-500 text-white py-12">
      {/* Header */}
      <div className="text-center mb-10 px-4">
        <h2 className="text-3xl font-bold">Kompaniyamiz Haqida</h2>
        <p className="text-lg mt-2">20 yildan ortiq vaqt davomida noyob sayohat tajribalarini taqdim etamiz.</p>
      </div>

      {/* Services Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto px-4 mb-10">
        {/* Card 1 */}
        <div className="bg-white text-black rounded-lg shadow-md p-6 text-center">
          <FaPlane size={30} className="text-blue-600 mx-auto mb-4" />
          <h3 className="font-bold text-lg">Xalqaro Sayohat</h3>
          <p className="text-sm mt-2">Dunyodagi eng go‘zal joylarga sayohatlarni tashkil etamiz.</p>
        </div>
        {/* Card 2 */}
        <div className="bg-white text-black rounded-lg shadow-md p-6 text-center">
          <FaHotel size={30} className="text-green-600 mx-auto mb-4" />
          <h3 className="font-bold text-lg">Qulay Mehmonxonalar</h3>
          <p className="text-sm mt-2">Eng yaxshi va eng qulay mehmonxonalar bilan qolaq.</p>
        </div>
        {/* Card 3 */}
        <div className="bg-white text-black rounded-lg shadow-md p-6 text-center">
          <FaMapMarkedAlt size={30} className="text-yellow-600 mx-auto mb-4" />
          <h3 className="font-bold text-lg">Maxsus Yo‘nalishlar</h3>
          <p className="text-sm mt-2">Har bir mijoz uchun individual yo‘nalishlarni yaratamiz.</p>
        </div>
        {/* Card 4 */}
        <div className="bg-white text-black rounded-lg shadow-md p-6 text-center">
          <FaUsers size={30} className="text-purple-600 mx-auto mb-4" />
          <h3 className="font-bold text-lg">Malakali Yo‘riqchilar</h3>
          <p className="text-sm mt-2">Har bir mijoz uchun individual yo‘nalishlarni yaratamiz.</p>
        </div>
      </div>

      {/* Company History Card */}
      <div className="max-w-6xl mx-auto px-4 mb-16">
        <div className="bg-white text-black rounded-lg shadow-md flex flex-col md:flex-row items-center p-6 gap-6">
          {/* Logo */}
          <img src="https://www.ifly.com.uz/assets/logo-BPA5zOgc.png" alt="Company Logo" className="w-28 h-28 object-contain" />

          {/* Text */}
          <div>
            <p className="text-blue-700 font-bold uppercase text-sm">Bizning Tariximiz</p>
            <p className="mt-2 text-sm">
              IFLY kompaniyasi tashkil etilganidan beri mijozlarga unutilmas sayohat tajribalarini taqdim etmoqda.
              Biz har doim eng yaxshi xizmatlarni ko‘rsatishga intilamiz va mijozlarimizning istak va ehtiyojlarini e’tiborga olamiz.
            </p>
            <a href="#" className="text-blue-600 mt-3 inline-block font-medium hover:underline">
              Batafsil o‘qing →
            </a>
          </div>
        </div>
      </div>

      {/* Testimonials (joy ajratilgan, slider keyin qo‘shiladi) */}
      <div className="text-center">
        <h3 className="text-2xl font-bold mb-6">Mijozlarimiz nima deydi</h3>
        {/* Slider joyi – bu yerga Slick yoki Swiper kiritish mumkin */}
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 px-4 text-black">
          <div className="bg-white p-6 rounded-lg shadow">
            <p className="text-sm mb-4">
              Buyurtmadan qaytishgacha hamma narsa silliq va yaxshi tashkil etilgan. Men albatta ularning xizmatidan yana foydalanaman.
            </p>
            <p className="text-right font-semibold">– Nigina</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <p className="text-sm mb-4">
              Biz uchun tayyorlangan maxsus dastur juda mukammal edi. Go‘yo ular bizning fikrimizni o‘qigandek!
            </p>
            <p className="text-right font-semibold">– Sabina</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <p className="text-sm mb-4">
              Joylashuvlar juda yuqori darajada edi va mahalliy tajribalar haqiqiy va qiziqarli edi.
            </p>
            <p className="text-right font-semibold">– Javohir</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;

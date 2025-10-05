import React, { useState } from 'react';

function Avia() {
  const [formData, setFormData] = useState({
    ism: '',
    familiya: '',
    birinchiRaqam: '',
    ikkinchiRaqam: '',
    orolDavlat: '',
    joqlashSanasi: '',
    orolSanasi: '',
    email: '',
    telegram: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Formani yuborish logikasi
    console.log(formData);
  };

  return (
    <div className="min-h-screen  bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1200px] mx-auto">
        {/* Sarlavha */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Avia bileti bron qilish
          </h1>
          <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
        </div>

        {/* Forma */}
        <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Ism va Familiya */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <div>
                <label htmlFor="ism" className="block text-sm font-medium text-gray-700 mb-2">
                  Ismingiz:
                </label>
                <input
                  type="text"
                  id="ism"
                  name="ism"
                  value={formData.ism}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  placeholder="Ismingizni kiriting"
                  required
                />
              </div>

              <div>
                <label htmlFor="familiya" className="block text-sm font-medium text-gray-700 mb-2">
                  Familiyangiz:
                </label>
                <input
                  type="text"
                  id="familiya"
                  name="familiya"
                  value={formData.familiya}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  placeholder="Familiyangizni kiriting"
                  required
                />
              </div>
            </div>

            {/* Telefon raqamlari */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <div>
                <label htmlFor="birinchiRaqam" className="block text-sm font-medium text-gray-700 mb-2">
                  Birinchi raqamingiz:
                </label>
                <input
                  type="tel"
                  id="birinchiRaqam"
                  name="birinchiRaqam"
                  value={formData.birinchiRaqam}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  placeholder="Birinchi mobil raqamingiz"
                  required
                />
              </div>

              <div>
                <label htmlFor="ikkinchiRaqam" className="block text-sm font-medium text-gray-700 mb-2">
                  Ikkinchi raqamingiz:
                </label>
                <input
                  type="tel"
                  id="ikkinchiRaqam"
                  name="ikkinchiRaqam"
                  value={formData.ikkinchiRaqam}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  placeholder="Ikkinchi mobil raqamingiz"
                />
              </div>
            </div>

            {/* Orol davlati */}
            <div>
              <label htmlFor="orolDavlat" className="block text-sm font-medium text-gray-700 mb-2">
                Orol davlati:
              </label>
              <select
                id="orolDavlat"
                name="orolDavlat"
                value={formData.orolDavlat}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                required
              >
                <option value="">Tanlang</option>
                <option value="AQSH">AQSH</option>
                <option value="Kanada">Kanada</option>
                <option value="Buyuk Britaniya">Buyuk Britaniya</option>
                <option value="Germaniya">Germaniya</option>
                <option value="Fransiya">Fransiya</option>
                <option value="Turkiya">Turkiya</option>
                <option value="BAA">BAA</option>
              </select>
            </div>

            {/* Sanalar */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <div>
                <label htmlFor="joqlashSanasi" className="block text-sm font-medium text-gray-700 mb-2">
                  Jo'qlash sanasi:
                </label>
                <input
                  type="date"
                  id="joqlashSanasi"
                  name="joqlashSanasi"
                  value={formData.joqlashSanasi}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  required
                />
              </div>

              <div>
                <label htmlFor="orolSanasi" className="block text-sm font-medium text-gray-700 mb-2">
                  Orol sanasi:
                </label>
                <input
                  type="date"
                  id="orolSanasi"
                  name="orolSanasi"
                  value={formData.orolSanasi}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  required
                />
              </div>
            </div>

            {/* Email va Telegram */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email:
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  placeholder="Email manzilingizni kiriting"
                  required
                />
              </div>

              <div>
                <label htmlFor="telegram" className="block text-sm font-medium text-gray-700 mb-2">
                  Telegram foydalanuvchi nomi:
                </label>
                <input
                  type="text"
                  id="telegram"
                  name="telegram"
                  value={formData.telegram}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  placeholder="@foydalanuvchi_nomi"
                />
              </div>
            </div>

            {/* Yuborish tugmasi */}
            <div className="pt-4">
              <button
                type="submit"
                className="w-full bg-orange-500 hover:bg-white text-white hover:text-orange-500 hover:border-orange-500 border font-semibold py-4 px-6 rounded-lg transition-colors duration-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                Yuborish
              </button>
            </div>
          </form>
        </div>

        {/* Qo'shimcha ma'lumot */}
        <div className="mt-6 text-center text-sm text-gray-600">
          <p>Barcha maydonlar to'ldirilishi shart. Ma'lumotlaringiz maxfiylik qoidalariga muvofiq qo'llaniladi.</p>
        </div>
      </div>
    </div>
  );
}

export default Avia;
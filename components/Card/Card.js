import { HeaderConfig } from '@/content/nuxt.config';

function Card() {
  return (
    <div className="bg-white py-10 dark:bg-[#2a2626]">
      <div className="max-w-[1400px] mx-auto px-4">
            <h1 className='Header__title text-[50px] py-5 uppercase  font-bold mx-auto text-center'>Davlatlarni O'rganing</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {HeaderConfig.Card.map(({ id, img, title, text }) => (
            <div
              key={id}
              className="rounded-2xl overflow-hidden shadow-lg dark:bg-[#3f3b3b] flex flex-col bg-gradient-to-br  from-orange-300 via-orange-500 to-orange-300"
            >
              <img
                src={img}
                alt={title}
                className="w-full h-48 object-cover hover:scale-120 hover:saturate-150 transition-transform duration-700"
              />

              <div className="p-5 text-white flex flex-col justify-between flex-grow">
                <div>
                  <h1 className="text-xl font-bold mb-2">{title}</h1>
                  <p className="text-sm mb-4">{text}</p>
                </div>

                <button className="mt-auto bg-white text-black px-4 py-2 rounded-md hover:bg-gray-200 transition w-fit">
                  Batafsil ma'lumot
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Card;

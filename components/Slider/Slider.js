import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const MySlider = () => {
  const settings = {
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
  };

  const Sliderhome = [ 
    { id: 1, img: "https://www.ifly.com.uz/assets/a-1-DbaUTjp8.jpg", title: "Xitoyni kashf eting", text: "Xitoyning eng mashhur diqqatga sazovor joylarini o'rganing va ajoyib madaniyati va tarixini kashf eting." },
    { id: 2, img: "https://www.ifly.com.uz/assets/i-1-BAh0CpFo.jpg", title: "Oroldagi dam olish", text: "Ajoyib orollarda manzaralarida tinchlikni his qiling" },
    { id: 3, img: "https://www.ifly.com.uz/assets/t-2-B47GAI8L.jpg", title: "Yaponiya", text: "Zamonaviy hayot va qadimgi an'analar malakati" },
    { id: 4, img: "https://www.ifly.com.uz/assets/d-1-PHDy7vV9.jpg", title: "Dubayni kashf eting", text: "Birlashgan Arab Amirliklarining yorqin shahrida hashamat va zamonaviylikni boshdan kechiring" },
    { id: 5, img: "https://www.ifly.com.uz/assets/los-1-Y9BbMaY4.jpg", title: "Malakali shahar", text: "Dunyonig kongilochar poytaxtiga shong'ing" },
    { id: 6, img: "https://www.ifly.com.uz/assets/t-1-B6QgCYK4.jpg", title: "Tropik Tailand", text: "Chiroyli plyajlarda dam oling va mazali taomlardan tatib ko'ring" },
    { id: 7, img: "https://www.ifly.com.uz/assets/tur-3-CB-g59cj.jpg", title: "Sehrli Turkiya", text: "Turkiyaning bosh tarixi va ajoyib manzaralarini kashf eting" },
  ];

  return (
    <div className=" pt-17 overflow-hidden">
      <div className="text-black  mx-auto">
        <Slider {...settings}>
          {Sliderhome.map((slide) => (
            <div key={slide.id} className="relative">
              <img
                src={slide.img}
                alt={slide.title}
                className="w-full rounded-[5px] bg-no-repeat bg-cover h-[550px] object-cover"
              />
             <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-opacity-75 text-white text-center">
  <h2 className="text-[8rem] text-nowrap max-[1200px]:text-nowrap max-[600px]:text-wrap max-[600px]:text-[3rem] max-[1199px]:text-[5rem] max-[770px]:text-[4rem]   font-bold bg-opacity-50">
    {slide.title}
  </h2>
  <p className="mt-2 text-[25px] w-[70%] mx-auto max-[770px]:hidden">{slide.text}</p>
</div>

            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default MySlider;

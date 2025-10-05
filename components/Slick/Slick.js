
import Slider from "react-slick";
import { HeaderConfig } from "@/content/nuxt.config";


function AutoPlayMethods() {
    const settings = {
    dots: true,
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: true,
    arrows: true,
    responsive: [
        {
            breakpoint: 1024, 
            settings: {
                slidesToShow: 2,
                slidesToScroll: 1,
                infinite: true,
                dots: true,
            },
        },
        {
            breakpoint: 768, 
            settings: {
                slidesToShow: 1,
                slidesToScroll: 1,
                dots: true,
                arrows: false, 
                history: false,
                VisuallyHidden: true,
            },
        },
    ],
};


    return (
        <div className="slider-container bg-orange-500 overflow-hidden dark:bg-[#2c2a2a] py-10">
            <div className="max-w-[1300px] mx-auto">
                <Slider {...settings}>
                    {HeaderConfig.Slick.map(({ id, img, title, text, button }) => (
                        <div key={id} className="px-4">
                            <div className="relative rounded-[20px] overflow-hidden h-[400px]">
                                <img
                                    src={img}
                                    alt={title}
                                    className="w-full  h-full object-cover  "
                                    style={{background:"black"}}
                                />
                                <div className="absolute inset-0  bg-opacity-50 flex flex-col justify-end p-6">
                                    <h1 className="text-white text-[30px] font-bold mb-2">{title}</h1>
                                    <p className="text-white mb-4 ">{text}</p>
                                    <button className="bg-orange-500 hover:bg-[#ffff] text-white hover:text-orange-500 duration-700 font-semibold py-2 px-6 rounded-full self-start">
                                        {button}
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </Slider>
            </div>
        </div>
    );
}

export default AutoPlayMethods;

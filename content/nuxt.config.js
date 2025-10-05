import { title } from "@/add/components/primitives";
import { button } from "@heroui/react";
import { FaFacebookF } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FiYoutube } from "react-icons/fi";

const HeaderConfig = {
  navItems: [
    { title: "Home", link: "/", text: "salom" },
    { title: "About", link: "/about", text: "Biz haqimizda" },
  ],
  wrap: [
    { link: "Ekskursiyalar" },
    { link: "Shahar" },
    { link: "Haqida" },
    { link: "Aloqaga chiqish" }
  ],
 Icon: [
  { icon: FaFacebookF },
  { icon: FaTwitter },
  { icon: FaInstagram},
  { icon: FaLinkedin },
  { icon: FiYoutube },
],
Sliderhome:[
  { id:1,  
    img:"https://www.ifly.com.uz/assets/a-1-DbaUTjp8.jpg", 
    title:"Xitoyni kashf eting", 
    text:"Xitoyning eng mashhur diqqatga sazovor joylarini o'rganing va ajoyib madaniyati va tarixini kashf eting."
  },
  { id:2,  
    img:"https://www.ifly.com.uz/assets/i-1-BAh0CpFo.jpg", 
    title:"Oroldagi dam olish", 
    text:"Ajoyib orollarda manzaralarida tinchlikni his qiling"
  },
  { id:3,  
    img:"https://www.ifly.com.uz/assets/t-2-B47GAI8L.jpg", 
    title:"Yaponiya", 
    text:"Zamonaviy hayot va qadimgi an'analar malakati"
  },
  { id:4,  
    img:"https://www.ifly.com.uz/assets/d-1-PHDy7vV9.jpg", 
    title:"Dubayni kashf eting", 
    text:"Birlashgan Arab Amirliklarining yorqin shahrida hashamat va zamonaviylikni boshdan kechiring"
  },
  { id:5,  
    img:"https://www.ifly.com.uz/assets/los-1-Y9BbMaY4.jpg", 
    title:"Malakali shahar", 
    text:"Dunyonig kongilochar poytaxtiga shong'ing"
  },
  { id:6,  
    img:"https://www.ifly.com.uz/assets/t-1-B6QgCYK4.jpg", 
    title:"Tropik Tailand", 
    text:"Chiroyli plyajlarda dam oling va mazali taomlardan tatib ko'ring"
  },
  {
    id:7,
    img:"https://www.ifly.com.uz/assets/tur-3-CB-g59cj.jpg",
    title:"Sehrli Turkiya",
    text:"Turkiyaning bosh tarixi va ajoyib manzaralarini kashf eting"
  }
],
Header:[
  {
    id:1,
    title:"Hayratlanarli Plyaj",
    text:"Zamonaviy plyajlarni kashf eting va quyosh ostida dam oling.",
  },
   {
    id:2,
    title:"Tog' Sarguzashtlari",
    text:"Hayajonli tog' sayohatiga chiqib, tabiatni o'rganing.",
  },
   {
    id:3,
    title:"Shahar Turlari",
    text:"Hayajonli tog' sayohatiga chiqib, tabiatni o'rganing.",
  },
],
Slick:[
  { id:1,  
    img:"https://www.ifly.com.uz/assets/a-1-DbaUTjp8.jpg", 
    title:"Xitoyni kashf eting", 
    text:"Xitoyning eng mashhur diqqatga sazovor joylarini o'rganing va ajoyib madaniyati va tarixini kashf eting.",
    button:"Biz bilan bog'laning"
  },
  { id:2,  
    img:"https://www.ifly.com.uz/assets/i-1-BAh0CpFo.jpg", 
    title:"Oroldagi dam olish", 
    text:"Ajoyib orollarda manzaralarida tinchlikni his qiling",
    button:"Biz bilan bog'laning"
  },
  { id:3,  
    img:"https://www.ifly.com.uz/assets/t-2-B47GAI8L.jpg", 
    title:"Yaponiya", 
    text:"Zamonaviy hayot va qadimgi an'analar malakati",
    button:"Biz bilan bog'laning"
  },
  { id:4,  
    img:"https://www.ifly.com.uz/assets/d-1-PHDy7vV9.jpg", 
    title:"Dubayni kashf eting", 
    text:"Birlashgan Arab Amirliklarining yorqin shahrida hashamat va zamonaviylikni boshdan kechiring",
    button:"Biz bilan bog'laning"
  },
  { id:5,  
    img:"https://www.ifly.com.uz/assets/los-1-Y9BbMaY4.jpg", 
    title:"Malakali shahar", 
    text:"Dunyonig kongilochar poytaxtiga shong'ing",
    button:"Biz bilan bog'laning"
  },
  { id:6,  
    img:"https://www.ifly.com.uz/assets/t-1-B6QgCYK4.jpg", 
    title:"Tropik Tailand", 
    text:"Chiroyli plyajlarda dam oling va mazali taomlardan tatib ko'ring",
    button:"Biz bilan bog'laning"
  },
  {
    id:7,
    img:"https://www.ifly.com.uz/assets/tur-3-CB-g59cj.jpg",
    title:"Sehrli Turkiya",
    text:"Turkiyaning bosh tarixi va ajoyib manzaralarini kashf eting",
    button:"Biz bilan bog'laning"
  }
],
Card:[
  {id:1,
    img:"https://www.ifly.com.uz/assets/a-1-DbaUTjp8.jpg",
    title:'Tokio, Yaponiya',
    text:"Tokio Yaponiya poytaxti bo'lib, an'anaviy ibodatxonalarni zamonaviy osmono'parlar bilan birlashtiradi.",
    button:"Batafsil ma'lumot"
  },
   {id:2,
    img:"https://www.ifly.com.uz/assets/i-1-BAh0CpFo.jpg",
    title:'Orol qochishi',
    text:"Shahar shovqinidan uzoqda, tabiatning ajoyib go'zalligida dam oling.",
    button:"Batafsil ma'lumot"
  },
   {id:3,
    img:"https://www.ifly.com.uz/assets/v-1-BW6h-6i6.jpg",
    title:'Vetnam sarguzashti',
    text:"Vetnamning go'zalligiga kirib boring, rang-barang guruch teraslari va noyob madaniyat bilan tanishing!",
    button:"Batafsil ma'lumot"
  },
   {id:4,
    img:"https://www.ifly.com.uz/assets/d-1-PHDy7vV9.jpg",
    title:'Dubai BAA',
    text:"Dubayning kelajakdagi skylinesi va hashamatini guvohi bo'ling.",
    button:"Batafsil ma'lumot"
  },
   {id:5,
    img:"https://www.ifly.com.uz/assets/los-1-Y9BbMaY4.jpg",
    title:'Maldivlar',
    text:"Los-Anjeles rang-barang madaniyat va Gollivud belgilari kabi mashhur joylarni taklif etadi.",
    button:"Batafsil ma'lumot"
  },
   {id:6,
    img:"https://www.ifly.com.uz/assets/t-1-B6QgCYK4.jpg",
    title:'Tropik Tailand',
    text:"Tailand chiroyli orollari, ko'chada oziq-ovqat va boy madaniyat merosi bilan mashhur.",
    button:"Batafsil ma'lumot"
  },
   {id:7,
    img:"https://www.ifly.com.uz/assets/tur-3-CB-g59cj.jpg",
    title:"Mo'jizaviy Turkiya",
    text:"Turkiya Evropa va Osiyo madaniyatlarining noyob aralashmasini taklif etadi.",
    button:"Batafsil ma'lumot"
  },
]

};

export { HeaderConfig };

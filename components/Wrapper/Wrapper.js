import Image from "next/image";
import { HeaderConfig } from "@/content/nuxt.config";
import { useState, useEffect } from "react";
import { Switch } from "@/components/ui/switch";
import { HiBars3BottomRight } from "react-icons/hi2";
import { IoCloseSharp } from "react-icons/io5";

function Wrapper() {
  const [scrolled, setScrolled] = useState(false);
  const [toggle, settoggle]=useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;
      setScrolled(offset > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedTheme = localStorage.getItem("theme");

      if (storedTheme === "dark") {
        setIsDarkMode(true);
        document.documentElement.classList.add("dark");
      } else if (storedTheme === "light") {
        setIsDarkMode(false);
        document.documentElement.classList.remove("dark");
      } else {
        const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
        setIsDarkMode(prefersDark);
        if (prefersDark) {
          document.documentElement.classList.add("dark");
        }
      }
    }
  }, []);
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDarkMode]);

  return (
    <div className="Wrapper">
      <div
        className={`Wrapper__container h-[60px] fixed top-0 right-0 left-0 w-full z-50 transition-colors duration-500 ${
          scrolled
            ? "backdrop-blur-md bg-gradient-to-r h-[50px] via-[#e4e4e4]/40 to-[#f7f7f7]/20 text-black bg-white dark:bg-white"
            : "text-white bg-orange-500  dark:bg-[#121212] h-[70px]"
        }`}
      >
        <nav className="flex justify-between px-2 items-center max-w-[1400px] mx-auto">
          <Image
            src="https://www.ifly.com.uz/assets/logo-BPA5zOgc.png"
            alt="Fly.uz Logo"
            width={60}
            height={80}
          />

          <ul className="flex items-center justify-between gap-5">
            {HeaderConfig.wrap.map(({ link }, idx) => (
              <li className="text-[20px] max-[890px]:hidden font-bold" key={idx}>
                {link}
              </li>
            ))}
          </ul>

          <div className="Wrapper__icons max-[415px]:hidden flex items-center gap-3">

            <div className="items-center">
              <select>
                <option>Uzbek</option>
                <option>English</option>
                <option>Russian</option>
              </select>
            </div>
            <Switch
              checked={isDarkMode}
              onCheckedChange={setIsDarkMode}
            />

            {HeaderConfig.Icon.map(({ icon: Icon }, i) => (
              <Icon key={i} className="text-[30px]" />
            ))}
          </div>
          {toggle ? (<IoCloseSharp className="text-[30px] hidden max-[500px]:block" onClick={()=>settoggle(false)}/>) :(<HiBars3BottomRight className="text-[30px] hidden max-[500px]:block" onClick={()=>settoggle(true)}/>)}
        </nav>
        {toggle && 
          <div className="w-full top-16 left-0 right-0 bg-white dark:bg-[#121212] dark:text-orange-500 text-black py-5 px-2">
            <ul className="flex flex-col  items-center justify-between gap-5">
              {HeaderConfig.wrap.map(({ link }, idx) => (
                <li className="text-[20px] font-bold" key={idx}>
                  {link}
                </li>
              ))}
            </ul>
            <div className="flex flex-col mx-auto items-center gap-3 mt-5 w-[50%]">

            <select>
              <option>Uzbek</option>
              <option>English</option>
              <option>Russian</option>
            </select>
            <Switch
              checked={isDarkMode}
              onCheckedChange={setIsDarkMode}
              />
              </div>
          </div>
        }
      </div>
    </div>
  );
}

export default Wrapper;

import {HeaderConfig} from "@/content/nuxt.config";
function Header() {
  return (
    <div className="Header">
      <div className="Header__container py-10 dark:bg-[#121212] bg-white">
        <nav className="Header__nav max-w-[1300px] mx-auto">
          <ul className="Header__list grid grid-cols-3 max-[1100px]:text-center px-3 max-[1100px]:shadow-lg max-[1100px]:grid-cols-2 max-[735px]:grid-cols-1 items-center  justify-center gap-10 ">
            {HeaderConfig.Header.map(({ title, text ,id}) => (
              <li className="Header__item shadow-2xl px-7  dark:bg-white dark:text-black bg-[#3d3434d2] text-white rounded-2xl py-8 " key={id}>
                <h1 className="text-[30px] font-bold">{title}</h1>
                <p className="text-[20px] font-serif">{text}</p>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}

export default Header
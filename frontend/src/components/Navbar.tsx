import { useEffect, useState } from "react"
import { IoMdSunny } from "react-icons/io";
import { RiMoonClearFill } from "react-icons/ri";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../store/store";
import { FaAngleDown } from "react-icons/fa";
import { BiLogOut } from "react-icons/bi";
import { logout } from "../api/auth/logout";
import { setUserData } from "../store/userSlice";

const Navbar = () => {
  const [isDark, setIsDark] = useState<boolean>(true);
  const [menuOpen, setMenuOpen] = useState<boolean>(false);

  const { userData } = useSelector((state: RootState) => state.user);
  const dispatch = useDispatch();

  const userName = (userData as { name?: string } | null)?.name || "Guest";

  const initialLetter = userName.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();

  useEffect(() => {
    if (typeof window === undefined) return;

    const theme = window.localStorage.getItem("theme");

    const dark = theme ? theme === "dark" : true;

    document.documentElement.classList.toggle("dark", dark);
    setIsDark(dark);
  }, []);

  const toggleTheme = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);

    document.documentElement.classList.toggle("dark", newTheme);

    window.localStorage.setItem("theme", newTheme ? "dark" : "light");
  }

  const handleLogout = async () => {
    await logout();
    dispatch(setUserData(null));
  }

  return (
    <div className='w-full h-16 bg-white/70 dark:bg-white/[0.03] backdrop-blur-xl border-b border-slate-200/70 dark:border-white/[0.07] flex items-center justify-between px-6 gap-6 font-sans transition-colors duration-300'>
      <div className="flex items-center gap-2.5 shrink-0">
        <span className="text-slate-900 dark:text-white font-bold text-[17px] tracking-tight">Vertex <span className="text-red-600">AI</span></span>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <button onClick={toggleTheme} className="w-10 h-10 flex items-center justify-center rounded-full text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/[0.06] transition-colors duration-150 cursor-pointer">
          {isDark ? <RiMoonClearFill size={22} /> : <IoMdSunny size={22} />}
        </button>

        <div className="relative ml-1">
          <button onClick={() => setMenuOpen(p => !p)} className="flex items-center gap-2 pl-2.5 pr-2 h-10 rounded-full hover:bg-slate-100 dark:hover:bg-white/[0.06] transition-colors duration-150 cursor-pointer">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-slate-600 to-slate-700 dark:from-slate-200 dark:to-white flex items-center justify-center overflow-hidden ring-1 ring-black/5 dark:ring-white/20">
              <span className="font-bold text-white dark:text-slate-900">{initialLetter}</span>
            </div>

            <span className="text-[13.5px] font-medium text-slate-700 dark:text-slate-200 hidden sm:inline flex ">{userName}</span>
            <FaAngleDown size={16} className={`text-slate-400 dark:text-slate-100 transition-transform duration-150 ${menuOpen ? "rotate-180" : ""}`} />
          </button>

          {menuOpen && (
            <div className="absolute right-0 mt-2 w-52 bg-white/95 dark:bg-[#12121c]/95 backdrop-blur-xl border border-slate-200 dark:border-white/[0.08] rounded-xl shadow-xl py-1.5 animate-[fadeIn_0.15s_ease-out]">
              <div className="px-3.5 py-2.5 border-b border-slate-100 dark:border-white/[0.06] flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-slate-600 to-slate-700 dark:from-slate-200 dark:to-white flex items-center justify-center overflow-hidden ring-1 ring-black/5 dark:ring-white/20">
                  <span className="font-semibold text-[12px] text-white dark:text-slate-900">
                    {initialLetter}
                  </span>
                </div>

                <div className="min-w-0">
                  <h2 className="text-[13px] font-medium text-slate-800 dark:text-slate-200 truncate">{userName}</h2>
                  <p className="text-[11px] text-slate-400 dark:text-slate-500 truncate">{(userData as { email?: string } | null)?.email}</p>
                </div>

              </div>


              <button onClick={handleLogout} className="w-full font-bold flex items-center gap-2.5 px-3.5 py-2 text-[15px] text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors duration-150 cursor-pointer"><BiLogOut size={24} /> Logout</button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Navbar
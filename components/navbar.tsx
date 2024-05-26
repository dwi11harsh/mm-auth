import { musicMonitorSVG } from "@/public";
import Image from "next/image";
import LoginLogoutButton from "./login-logout-button";

export const Navbar = () => {
  try {
    return (
      <>
        <nav className="mx-0 mt-0 px-0 w-full sticky top-0 z-50 bg-slate-100 py-3 dark:bg-slate-950 sladow-xl">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center justify-center">
                {/* music monitor logo */}
                {/* <Image
                  className="bg-blue"
                  height={100}
                  width={300}
                  sizes="(max-width: 768px) 100vw, 33vw"
                  src={musicMonitorSVG}
                  alt="Music Monitor logo"
                /> */}
              </div>
              <div className="flex-shrink-0 text-slate-950 justify between">
                <div>{/* Theme button */}</div>
                <LoginLogoutButton />
              </div>
            </div>
          </div>
        </nav>
      </>
    );
  } catch (e) {}
};

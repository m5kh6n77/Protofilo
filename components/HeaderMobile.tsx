import Image from "next/image";
import { useState } from "react";
import MenuMobile from "./MenuMobile";

const HeaderMobile = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <div className="tmp-responsive-header-style d-block d-xl-none header--sticky">
        <div className="row align-items-center">
          <div className="col-6">
            <div className="logo">
              <a href="index.html">
                <Image
                  alt="DPLand - Mohsen Khorasani FullStack Developer - محسن خراسانی توسعه دهنده فول استک"
                  src="/assets/images/logo/logo1.png"
                  width={120}
                  height={120}
                />
              </a>
            </div>
          </div>
          <div className="col-6">
            <div className="header-right text-end">
              <div className="tmp-side-collups-area d-flex justify-content-end">
                <button
                  className="tmp-menu-bars humberger_menu_active"
                  onClick={() => setMenuOpen(true)}
                >
                  <i className="fa-regular fa-bars-staggered"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <MenuMobile open={menuOpen} setOpen={setMenuOpen} />
    </>
  );
};

export default HeaderMobile;

import Image from "next/image";

interface Props {
  open: boolean;
  setOpen: (val: boolean) => void;
}

const MenuMobile = ({ open, setOpen }: Props) => {
  const closeMenu = () => {
    setOpen(false);
  };

  return (
    <div
      className={`tmp-popup-mobile-menu ${open ? "active" : ""}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) closeMenu();
      }}
    >
      <div className="inner">
        <div className="header-top">
          <div className="logo">
            <a className="logo-area" href="index.html">
              <Image
                alt="DPLand - Mohsen Khorasani FullStack Developer - محسن خراسانی توسعه دهنده فول استک"
                className="logo-dark"
                src="/assets/images/logo/logo.png"
                width={350}
                height={350}
              />
              <Image
                alt="DPLand - Mohsen Khorasani FullStack Developer - محسن خراسانی توسعه دهنده فول استک"
                className="logo-white"
                src="/assets/images/logo/logo.png"
                width={350}
                height={350}
              />
            </a>
          </div>
          <div className="close-menu">
            <button
              className="close-button tmp-round-action-btn"
              onClick={closeMenu}
            >
              <i className="fa-sharp fa-light fa-xmark"></i>
            </button>
          </div>
        </div>
        <ul className="tmp-mainmenu onepagenav-click">
          <li>
            <a className="smoth-animation" href="#home" onClick={closeMenu}>
              خانه
            </a>
          </li>
          <li>
            <a className="smoth-animation" href="#about" onClick={closeMenu}>
              درباره من
            </a>
          </li>
          <li>
            <a
              className="smoth-animation"
              href="#portfolio"
              onClick={closeMenu}
            >
              نمونه کارها
            </a>
          </li>
          <li>
            <a className="smoth-animation" href="#resume" onClick={closeMenu}>
              رزومه
            </a>
          </li>
          <li>
            <a className="smoth-animation" href="#clients" onClick={closeMenu}>
              همکاران و کارفرمایان
            </a>
          </li>
          {/* <li>
            <a className="smoth-animation" href="#pricing" onClick={closeMenu}>
              قیمت گذاری
            </a>
          </li> */}
          <li>
            <a className="smoth-animation" href="#blog" onClick={closeMenu}>
              وبلاگ
            </a>
          </li>
          <li>
            <a className="smoth-animation" href="#contacts" onClick={closeMenu}>
              تماس
            </a>
          </li>
        </ul>
        <div className="social-share-style-1 mt--40">
          <span className="title">شبکه های اجتماعی</span>
          <div className="social-link">
            <a href="#">
              <i className="fa-brands fa-instagram"></i>
            </a>
            <a href="#">
              <i className="fa-brands fa-linkedin-in"></i>
            </a>
            <a href="#">
              <i className="fa-brands fa-twitter"></i>
            </a>
            <a href="#">
              <i className="fa-brands fa-facebook-f"></i>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MenuMobile;

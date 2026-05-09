import { useServiceWidget } from "@/hooks/useServiceWidget";
import HomeIcon from "@/icons/Home";
import FeatureIcon from "@/icons/Feature";
import WorkSamplesIcon from "@/icons/WorkSamples";
import CVIcon from "@/icons/CV";
import CustomerIcon from "@/icons/Customer";
import BlogIcon from "@/icons/Blog";
import CallIcon from "@/icons/Call";
import Image from "next/image";
import Link from "next/link";
import { ReactNode } from "react";
import { useNavigationEffects } from "@/hooks/useNavigationEffects";

const StaticSide = () => {
  const { widgetRef, currentIndex, setCurrentIndex } = useServiceWidget();
  useNavigationEffects(setCurrentIndex);
  return (
    <div className="hidden xl:block">
      <header className="tmp-header-area flex items-start flex-col header-left-sticky">
        <div className="inner-wrapper">
          <div className="border-5 border-border max-w-87.5 rounded-full overflow-hidden">
            <Link href="/">
              <Image
                src="/assets/images/logo/banner-user-image-04.jpg"
                alt="DPLand - Mohsen Khorasani FullStack Developer - محسن خراسانی توسعه دهنده فول استک"
                width={350}
                height={350}
                className="w-full h-auto"
                priority
              />
            </Link>
          </div>

          <nav
            ref={widgetRef}
            className="mainmenu-nav navbar-example2 onepagenav services-widget"
            id="sideNavs"
          >
            <ul className="primary-menu nav nav-pills">
              <div className="active-bg"></div>

              {navList.map((item, index) => {
                return (
                  <NavItem
                    item={item}
                    key={index}
                    index={index}
                    currentIndex={currentIndex}
                    onClick={() => setCurrentIndex(index)}
                  />
                );
              })}
            </ul>
          </nav>
          {/* SOCIAL */}
          <div className="footer mt-6">
            <div className="social-share-style-1">
              <span className="title block mb-2">شبکه‌های اجتماعی</span>

              <div className="social-link flex gap-3">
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
      </header>
    </div>
  );
};

export default StaticSide;

interface NavItemType {
  href: string;
  title: string;
  icon: ReactNode;
}
const NavItem = ({
  item,
  currentIndex,
  index,
  onClick,
}: {
  item: NavItemType;
  currentIndex: number;
  index: number;
  onClick: () => void;
}) => {
  const { href, title, icon } = item;
  return (
    <li
      className={`service-item nav-item ${currentIndex === index ? "current" : ""}`}
    >
      <a className="nav-link smoth-animation" href={href} onClick={onClick}>
        {icon}
        {title}
      </a>
    </li>
  );
};

const navList: NavItemType[] = [
  {
    href: "#home",
    title: "خانه",
    icon: <HomeIcon />,
  },
  {
    href: "#about",
    title: "درباره من",
    icon: <FeatureIcon />,
  },
  {
    href: "#portfolio",
    title: "نمونه کارها",
    icon: <WorkSamplesIcon />,
  },
  {
    href: "#resume",
    title: "رزومه",
    icon: <CVIcon />,
  },
  {
    href: "#clients",
    title: "همکاران و کارفرمایان",
    icon: <CustomerIcon />,
  },
  // {
  //   href: "#pricing",
  //   title: "قیمت گذاری",
  //   icon: <PricingIcon />,
  // },
  {
    href: "#blog",
    title: "وبلاگ",
    icon: <BlogIcon />,
  },
  {
    href: "#contacts",
    title: "تماس",
    icon: <CallIcon />,
  },
];

"use client";

import HeaderMobile from "@/components/HeaderMobile";
import About from "@/components/MainPage/About";
import Blog from "@/components/MainPage/Blog";
import Clients from "@/components/MainPage/Clients";
import Contacts from "@/components/MainPage/Contacts";
import First from "@/components/MainPage/First";
import Portfolio from "@/components/MainPage/Portfolio";
import Resume from "@/components/MainPage/Resume";
import StaticSide from "@/components/StaticSide";
import { useAnimationOnHover } from "@/hooks/useAnimationOnHover";
import Image from "next/image";

export default function Home() {
  useAnimationOnHover("tmponhover");

  return (
    <>
      <StaticSide />
      <HeaderMobile />
      <div className="page-with-left-header" id="smooth-content">
        <First />
        <About />
        <Portfolio />
        <Resume />
        <Clients />
        {/* <Pricing /> */}
        <Blog />
        <Contacts />

        <div className="tmp-footer-area footer-style-4 tmp-section-gap">
          <div className="container">
            <div className="row">
              <div className="col-lg-12">
                <div className="footer-area text-center">
                  <div className="logo  flex justify-center">
                    <a href="index.html">
                      <Image
                        alt="DPLand - Mohsen Khorasani FullStack Developer - محسن خراسانی توسعه دهنده فول استک"
                        src="/assets/images/logo/logo1.png"
                        width={350}
                        height={350}
                      />
                    </a>
                  </div>
                  <p className="description mt--30">
                    ©{new Date().getFullYear()}
                    کلیه حقوق محفوظ است
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

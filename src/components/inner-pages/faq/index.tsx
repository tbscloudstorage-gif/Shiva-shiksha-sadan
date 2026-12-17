import FaqArea from "@/components/faq/FaqArea";
import NewsletterThree from "@/components/newsletter/NewsletterThree";
import Breadcrumb from "@/components/breadcrumb/Breadcrumb";

import FooterThree from "@/layouts/footers/FooterThree";
// import HeaderInner from "@/layouts/headers/HeaderInner";
import Wrapper from "@/layouts/Wrapper";
import BackToTop from "@/components/common/BackToTop";import HeaderOne from "@/layouts/headers/HeaderOne";
;

export default function Faq() {
  return (
    <Wrapper>
      <HeaderOne />
      <main>
        <Breadcrumb title="FAQs" subtitle="FAQs" breadcrumb_img="/assets/img/about/brd-fee.jpeg" />
        <FaqArea />
        <NewsletterThree style_2={true} />
      </main>
      <FooterThree />
      <BackToTop />
    </Wrapper>
  )
}

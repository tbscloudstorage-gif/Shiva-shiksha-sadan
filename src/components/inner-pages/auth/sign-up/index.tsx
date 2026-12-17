import FooterThree from "@/layouts/footers/FooterThree";
import Wrapper from "@/layouts/Wrapper";
import BackToTop from "@/components/common/BackToTop";
import Breadcrumb from "@/components/breadcrumb/Breadcrumb";
import SignupForm from "@/components/form/SignupForm";
import NewsletterThree from "@/components/newsletter/NewsletterThree";
import HeaderOne from "@/layouts/headers/HeaderOne";


export default function Signup() {
  return (
    <Wrapper>
      <HeaderOne />
      <main>
                <Breadcrumb title="Apply Now" subtitle="Apply Now" breadcrumb_img="/assets/img/about/brd-fee.jpeg" />

        <SignupForm />            
        <NewsletterThree style_2={true} />
      </main>
      <FooterThree />
      <BackToTop />
    </Wrapper>
  )
}

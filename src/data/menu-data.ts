

// const home_1 = "/assets/img/menu/home-1.jpg";
// const home_2 = "/assets/img/menu/home-2.jpg";
// const home_3 = "/assets/img/menu/home-3.jpg";
// const home_4 = "/assets/img/menu/home-4.jpg";
// const home_5 = "/assets/img/menu/home-5.jpg";
// const home_6 = "/assets/img/menu/home-6.jpg";

// const home_7 = "/assets/img/menu/home-14.jpg";
// const home_8 = "/assets/img/menu/home-9.jpg";
// const home_9 = "/assets/img/menu/home-8.jpg";
// const home_10 = "/assets/img/menu/home-12.jpg";
// const home_11 = "/assets/img/menu/home-10.jpg";
// const home_12 = "/assets/img/menu/home-11.jpg";
// const home_13 = "/assets/img/menu/home-13.jpg";
// const home_14 = "/assets/img/menu/home-7.jpg";


interface DataType {
  id: number;
  title: string;
  link: string;
  img_dropdown?: boolean;
  has_dropdown?: boolean;
  mega_menu?: boolean;

  sub_menus?: {
    link: string;
    title: string;
    demo_img?: string;
  }[];

  mega_menus?: {
    title: string;
    menus: {
      link: string;
      title: string;
    }[];
  }[];
}

const menu_data: DataType[] = [

{
    id: 2,
    title: "About Us",
    link: "#",
    has_dropdown: true,
    sub_menus: [
          { link: "/about-school", title: "Overview" }, 
    { link: "/our-motto", title: "Motto" }, 
    { link: "/mission-&-vision", title: "Mission" }, 
        { link: "/mission-&-vision", title: "Vision" }, 




//             { link: "/tedx", title: "TEDx" }, 
//                         { link: "/about-school", title: "About School" }, 

//                   { link: "/our-philosophy", title: "Our Philosophy" },


//  { link: "/life-at-shiva", title: "Life at Shiva" },


       { link: "/principal-message", title: "From the Principal's Desk" }, 
 
      // { link: "/our-faculty", title: "Our Faculty" }, 
      //  { link: "/our-alumni", title: "Our Alumni" }, 
      //             { link: "/train-the-trainers", title: "Train The Trainer" },

      


    
          


      // { link: "/mandatory-public-disclosure", title: "Mandatory Public Disclosure" },

    ],
    // mega_menus: [
    //   {
    //     title: "About",
    //     menus: [
    //       { link: "/about-us-v1", title: "About School" },
    //       { link: "/about-us-v5", title: "Chairperson's Message" },
    //       { link: "/about-us-v4", title: "Principal's Message" },
    //       { link: "/about-us-v3", title: "Our Faculty" },
    //       { link: "/about-us-v2", title: "Awards & Honors" },
    //     ],
    //   },
    // {
    //   title: "Inner Pages",
    //   menus: [
    //     { link: "/career", title: "Career" },
    //     { link: "/career-details", title: "Career Details" },
    //     { link: "/event-grid", title: "Event Grid" },
    //     { link: "/event-list", title: "Event List" },
    //     { link: "/event-details", title: "Event Details" },
    //     { link: "/team-details", title: "Instructor Details" },
    //   ],
    // },
    // {
    //   title: "Inner Pages",
    //   menus: [
    //     { link: "/price", title: "Price" },
    //     { link: "/faq", title: "Faq" },
    //     { link: "/privacy-policy", title: "Privacy Policy" },
    //     { link: "/404", title: "Error" },
    //     { link: "/zoom-metting", title: "Zoom Metting" },
    //     { link: "/sign-in", title: "Sign In" },
    //   ],
    // },
    // {
    //   title: "Shop Pages",
    //   menus: [
    //     { link: "/shop", title: "Shop" },
    //     { link: "/shop-list", title: "Shop List" },
    //     { link: "/shop-details", title: "Shop Details" },
    //     { link: "/cart", title: "Cart" },
    //     { link: "/checkout", title: "Checkout" },
    //     { link: "/sign-up", title: "Sign Up" },
    //   ],
    // },
    // ],
  },

  {
    id: 2,
    title: "Happiness Curriculum",
    link: "/happiness-curriculum",
    has_dropdown: true,
    sub_menus: [
      { link: "/happiness-curriculum#happiness-overview", title: "Overview" },
       { link: "/happiness-curriculum#reduced-cognitive-load", title: "Reduced Cognitive Load" },
              { link: "/happiness-curriculum#cpa", title: "Numeracy with CPA" },
               { link: "/happiness-curriculum#Social-emotional-learning", title: "Kaizen Socia-Emotional Learning" },
                 { link: "/happiness-curriculum#rooted-indian-values", title: "Rooted Indian Values" },
                   { link: "/happiness-curriculum#gross&finemotor", title: "Gross & Fine Motor Skills" },
                     { link: "/happiness-curriculum#mariamontessari", title: "Maria Montessari Apparatuses" },
                                            { link: "/happiness-curriculum#reggioemilia", title: "Reggio Emilia Invitation Stations" },

                       { link: "/happiness-curriculum#Finnishexperiimentallearnning", title: "Finnish Experimental Learning" },
                                              { link: "/happiness-curriculum#specialisedsport", title: "Specialised Sports" },


  //          { link: "/academics", title: "Academics" }, 
  //          { link: "/pre-primary", title: "Pre-primary" }, 
  // { link: "/results", title: "Results" }, 
  //  { link: "/school-rules", title: "School Rules" }, 

   
      
    
      // { link: "/our-alumni", title: "Our Alumni" },
        
      // { link: "/guidelines-for-parents", title: " Guidelines For Parents" },
      //  { link: "/code-of-conduct", title: " Code of Conduct" },
      //   { link: "/undertaking", title: " Undertaking" }, 
            // { link: "/train-the-trainers", title: "Train The Trainer" },
          


      // { link: "/mandatory-public-disclosure", title: "Mandatory Public Disclosure" },

    ],
    // mega_menus: [
    //   {
    //     title: "About",
    //     menus: [
    //       { link: "/about-us-v1", title: "About School" },
    //       { link: "/about-us-v5", title: "Chairperson's Message" },
    //       { link: "/about-us-v4", title: "Principal's Message" },
    //       { link: "/about-us-v3", title: "Our Faculty" },
    //       { link: "/about-us-v2", title: "Awards & Honors" },
    //     ],
    //   },
    // {
    //   title: "Inner Pages",
    //   menus: [
    //     { link: "/career", title: "Career" },
    //     { link: "/career-details", title: "Career Details" },
    //     { link: "/event-grid", title: "Event Grid" },
    //     { link: "/event-list", title: "Event List" },
    //     { link: "/event-details", title: "Event Details" },
    //     { link: "/team-details", title: "Instructor Details" },
    //   ],
    // },
    // {
    //   title: "Inner Pages",
    //   menus: [
    //     { link: "/price", title: "Price" },
    //     { link: "/faq", title: "Faq" },
    //     { link: "/privacy-policy", title: "Privacy Policy" },
    //     { link: "/404", title: "Error" },
    //     { link: "/zoom-metting", title: "Zoom Metting" },
    //     { link: "/sign-in", title: "Sign In" },
    //   ],
    // },
    // {
    //   title: "Shop Pages",
    //   menus: [
    //     { link: "/shop", title: "Shop" },
    //     { link: "/shop-list", title: "Shop List" },
    //     { link: "/shop-details", title: "Shop Details" },
    //     { link: "/cart", title: "Cart" },
    //     { link: "/checkout", title: "Checkout" },
    //     { link: "/sign-up", title: "Sign Up" },
    //   ],
    // },
    // ],
  },

  
  {
    id: 4,
    title: "Competitive Curriculum",
    link: "/competitive-curriculum",
    has_dropdown: true,
    sub_menus: [
                            { link: "/competitive-curriculum#overviewcompetitivecurriculum", title: "Overview" },
                                 { link: "/competitive-curriculum#mathematics-with-rd-sharma", title: "Mathematics with RD Sharma" },
                                      { link: "/competitive-curriculum#science-with-lakhmir-singh", title: "Science with Lakhmir Singh" },
                                           { link: "/competitive-curriculum#mathematics-with-rd-sharma", title: "English Theatre" },
                                                { link: "/competitive-curriculum#computationthinking", title: "Computational Thinking" },
                                                     { link: "/competitive-curriculum#advancedrobotickits", title: "Advanced Robotic Kits" },
                                                          { link: "/competitive-curriculum#experimentallearning", title: "Experiential Learning" },
                                                               { link: "/competitive-curriculum#ethicsanddiscipline", title: "Ethics and Discipline" },
                                                                    { link: "/competitive-curriculum#mentalhealth", title: "Mental Health & Well-Being" },
                                                                         { link: "/competitive-curriculum#skilleducation", title: "Skill Education" },
                                                                          { link: "/rigorousrevisioncleass", title: "Rigorous Revision Classes" },
                                                                           { link: "/careerquest", title: "Career Quest" },

     

      //   { link: "/celebrations", title: "Celebrations" },
      // { link: "/e-shivanjali", title: "e-Shivanjali" },
      //    { link: "/gallery", title: "Gallery" },
      // { link: "/shiva-in-news", title: "Shiva in News" },
      //    { link: "/awards-&-honors", title: "Awards & Honors" },



    ],
  },
  {
    id: 3,
    title: "Life at Shiva",
    link: "/life-at-shiva",
    has_dropdown: true,
    sub_menus: [
        { title: "Sports", link: "/life-at-shiva#sports" },
  { title: "Performing Arts", link: "/life-at-shiva#sports" },

       { title: "Clubs", link: "/life-at-shiva#clubs" },
      { link: "/muns", title: "MUNs" },
    { title: "Communication Enrichment", link: "/life-at-shiva#extracurricular-at-shiva" },

      { title: "Community Service", link: "/life-at-shiva#extracurricular-at-shiva" },

        { title: "Spiritual Harmony", link: "/life-at-shiva#extracurricular-at-shiva" },
                { title: "Train the Trainers", link: "/train-the-tainers" },


    ],
    // mega_menu: false,
    // mega_menus: [
    //   {
    //     title: "Course Style",
    //     menus: [
    //       { link: "/courses-v1", title: "Courses Style 01" },
    //       { link: "/courses-v2", title: "Courses Style 02" },
    //       { link: "/courses-v3", title: "Courses Style 03" },
    //       { link: "/courses-v4", title: "Courses Style 04" },
    //     ],
    //   },
    //   {
    //     title: "Course Style",
    //     menus: [
    //       { link: "/courses-v5", title: "Courses Style 05" },
    //       { link: "/courses-v6", title: "Courses Style 06" },
    //       { link: "/courses-v7", title: "Courses Style 07" },
    //       { link: "/courses-v8", title: "Courses Style 08" },
    //     ],
    //   },
    //   {
    //     title: "Course Sidebar",
    //     menus: [
    //       { link: "/courses-list-sidebar", title: "Courses List Sidebar" },
    //       { link: "/courses-open-filter", title: "Courses Open Filter" },
    //       { link: "/courses-with-filter", title: "Courses With Filter" },
    //       { link: "/courses-grid-sidebar", title: "Courses Grid Sidebar" },
    //     ],
    //   },
    //   {
    //     title: "Course Details",
    //     menus: [
    //       { link: "/courses-details-v1", title: "Courses Details 01" },
    //       { link: "/courses-details-v2", title: "Courses Details 02" },
    //       { link: "/courses-details-v3", title: "Courses Details 03" },
    //       { link: "/courses-details-v4", title: "Courses Details 04" },
    //     ],
    //   },
    // ],
  },
{
    id: 4,
    title: "Showcase",
    link: "#",
    has_dropdown: true,
    sub_menus: [
          { link: "/tedx", title: "TEDx" }, 
      // { link: "/transport-facility", title: "Transport Facility" },
      //  { link: "/", title: "Infrastructure" },
      { link: "/results", title: " CBSE Results" },
      { link: "/", title: " Competitive Exam Results" },
      // { link: "/transport-facility", title: "Transport Facility" },
       { link: "/", title: " Sports Achievements" },
      { link: "/", title: " Inter-School Competitions" },
        { link: "/celebrations", title: "Celebrations" },
      // { link: "/transport-facility", title: "Transport Facility" },
      //  { link: "/our-faculty", title: "  Faculty" },
      { link: "/our-alumni", title: " Alumni" },
      { link: "/e-shivanjali", title: "  E-Shivanjali" },
      // { link: "/transport-facility", title: "Transport Facility" },
       { link: "/", title: " School Awards" },
      { link: "/shiva-in-news", title: " Shiva in News" },
      { link: "/", title: " Testimonials" },
      // { link: "/transport-facility", title: "Transport Facility" },
       { link: "", title: " Hall of Visitors" },
      { link: "/gallery", title: " Gallery" },
            { link: "/", title: " Social Media" },

     
    ],
  },
  {
    id: 5,
    title: "Admissions",
    link: "#",
    has_dropdown: true,
    sub_menus: [
            { link: "/why-choose-us", title: "Why Choose Us" },

      { link: "/fee-structure", title: "Fee Structure" },
      // { link: "/transport-facility", title: "Transport Facility" },
       { link: "/apply-now", title: "Apply Now" },
      { link: "/faq", title: "FAQs" },
     
    ],
  },
  {
    id: 5,
    title: "Get In Touch",
    link: "#",
    has_dropdown: true,
    sub_menus: [
            { link: "/contact-us", title: "Contact Us" },

      { link: "/careers", title: "Career" },
      // { link: "/transport-facility", title: "Transport Facility" },
       { link: "/", title: "Campus Tour Request" },
      { link: "/", title: "Meeting Request" },
     
    ],
  },
  
];

export default menu_data;
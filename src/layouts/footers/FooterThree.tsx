
type FooterItem = readonly [label: string, href?: string];
type FooterGroup = {
  title: string;
  items: FooterItem[];
};

type FooterProps = {
  links?: Record<string, string>;
  phone?: "0130-2242451, 2253385";
  email?: "info@shivashikshasadan.com";
};

const facebookUrl = "https://www.facebook.com/shivashikshasadansnp";
const whatsappUrl = "https://wa.me/919253590701";

const directionsUrl =
  "https://www.google.com/maps/dir/?api=1&destination=28.9909189%2C77.0131892&waypoints=Shiva%20Shiksha%20Sadan%20Vali%20Gali%2C%20Vijay%20Nagar%2C%20Sonipat%2C%20Haryana&travelmode=driving";

const mapUrl =
  "https://maps.google.com/maps?q=28.9909189%2C77.0131892&z=17&output=embed";

const facebookEmbed =
  `https://www.facebook.com/plugins/page.php?href=${encodeURIComponent(facebookUrl)}` +
  "&tabs=timeline&width=280&height=400&small_header=true&adapt_container_width=true";

const footerColumns: FooterGroup[][] = [
  [
    {
      title: "About Us",
      items: [
        ["Overview", "/about-school"],
        ["Motto" , "/our-motto"],
        ["Mission" , "/mission-&-vision"],
        ["Vision" , "mission-&-vision"],
        ["From the Principal’s Desk" ,  "/form-the-principal-desk"],
      ],
    },
    {
      title: "Admissions",
      items: [
        ["Fee Structure", "/fee-structure"],
        ["Apply Now", "/apply-now"],
        ["FAQ", "/faq"],
      ],
    },
    {
      title: "Get in Touch",
      items: [["Contact Us", "/contact-us"]],
    },
  ],
  [
    {
      title: "Happiness Curriculum",
      items: [
        ["Overview", "/happiness-curriculum#happiness-overview"],
        ["Reduced Cognitive Load" ,"/happiness-curriculum#reduced-cognitive-load"],
        ["Numeracy with CPA" , "/happiness-curriculum#cpa"],
        ["Kaizen Socio-Emotional Learning", "happiness-curriculum#Social-emotional-learning"],
        ["Rooted Indian Values" , "/happiness-curriculum#rooted-indian-values"],
        ["Gross & Fine Motor Skills" , "/happiness-curriculum#gross&finemotor"],
        ["Maria Montessori Apparatuses" ,"/happiness-curriculum#mariamontessari"],
        ["Reggio Emilia Invitation Stations" ,"/happiness-curriculum#reggioemilia"],
        ["Finnish Experiential Learning" , "/happiness-curriculum#Finnishexperiimentallearnning"],
        ["Specialised Sports" ,"/happiness-curriculum#specialisedsport"],
      ],
    },
  ],
  [
    {
      title: "Competitive Curriculum",
      items: [
        ["Overview", "/competitive-curriculum#overviewcompetitivecurriculum"],
        ["Mathematics with RD Sharma" , "/competitive-curriculum#mathematics-with-rd-sharma"],
        ["Science with Lakhmir Singh" , "/competitive-curriculum#science-with-lakhmir-singh"],
        ["English Theatre" , "/competitive-curriculum#englishtheatre"],
       
        ["Advanced Robotic Kits" ,"/competitive-curriculum#advancedrobotickits"],
        ["Experiential Learning" , "/competitive-curriculum#experimentallearning"] ,
        ["Ethics and Discipline" , "/competitive-curriculum#ethicsanddiscipline"],
        ["Mental Health & Well-Being" , "/competitive-curriculum#mentalhealth"],
        ["Skill Education" ,"/competitive-curriculum#skilleducation"],
        ["Rigorous Revision Classes" , "/competitive-curriculum#rigorousrevisioncleass"],
        ["Career Quest" , "/competitive-curriculum#careerquest"] ,
         ["Computational Thinking" , "/competitive-curriculum#computationthinking"] ,
      ],
    },
  ],
  [
    {
      title: "Life at Shiva",
      items: [
      
        ["Sports", "/life-at-shiva#sports"],
        ["Performing Arts"],
        ["Clubs", "/life-at-shiva#clubs"],
        ["MUNs"],
        ["Communication Enrichment"],
        ["Community Service"],
        ["Spiritual Harmony"],
        ["Train the Trainers", "/train-the-trainers"],
      ],
    },
    {
      title: "CBSE Corner",
      items: [["Mandatory Public Disclosure" , "/mandatory-public-disclosure"]],
    },
    {
      title: "Quick Links",
      items: [
        ["Careers", "/careers"],
        ["Campus Tour Request" , "/"],
        ["Meeting Request", "/"],
      ],
    },
  ],
  [
    {
      title: "Showcase",
      items: [
        ["TEDx", "/tedx"],
        // ["Infrastructure"],
        ["CBSE Results", "/results"],
        // ["Competitive Exam Results"],
        ["Sports Achievements" , "/sports-achievements"],
        // ["Inter-School Competitions"],
        ["Celebrations", "/celebrations"],
        // ["Faculty" , "our-faculty"],
        ["Alumni", "/our-alumni"],
        ["E-Shivanjali", "/e-shivanjali"],
        ["School Awards", "/awards-&-honors"],
        ["Shiva in News", "/shiva-in-news"],
        ["Testimonials"],
        ["Hall of Visitors"],
        ["Gallery", "/gallery"],
        ["Social Media", "/"],
      ],
    },
  ],
];



const socials = [
  {
    name: "Instagram",
    icon: "instagram",
    color: "instagram",
    href: "https://www.instagram.com/shiva.shiksha.sadan/",
  },
  {
    name: "Facebook",
    icon: "facebook-f",
    color: "facebook",
    href: facebookUrl,
  },

  {
    name: "YouTube",
    icon: "youtube",
    color: "youtube",
    href: "https://www.youtube.com/@shivavirtualeducation",
  },
];

export default function FooterThree({
  links = {},}: FooterProps) {
  return (
    <footer className="shiva-footer">
      <div className="shiva-footer__container">
        <div className="shiva-footer__top">
          <div className="shiva-footer__navigation">
            <div className="shiva-footer__brand">
              <a href="/">Shiva Shiksha Sadan</a>
              <p>Dev Nagar, Sonipat, Haryana</p>
            </div>

            <nav className="shiva-footer__columns" aria-label="Footer navigation">
              {footerColumns.map((column) => (
                <div key={column[0].title}>
                  {column.map(({ title, items }) => (
                    <section className="shiva-footer__group" key={title}>
                      <h2>{title}</h2>
                      <ul>
                        {items.map(([label, defaultHref]) => {
                          const href = links[label] ?? defaultHref;

                          return (
                            <li key={label}>
                              {href ? <a href={href}>{label}</a> : <span>{label}</span>}
                            </li>
                          );
                        })}
                      </ul>
                    </section>
                  ))}
                </div>
              ))}
            </nav>

         
          </div>

          <section className="shiva-footer__facebook">
            <h2>Follow Us on Facebook</h2>
            <iframe
              src={facebookEmbed}
              title="Shiva Shiksha Sadan Facebook timeline"
              loading="lazy"
            />
            <a href={facebookUrl} target="_blank" rel="noopener noreferrer">
              Visit our Facebook page
            </a>
          </section>
        </div>

        <section className="shiva-footer__visit">
          <div className="shiva-footer__address">
            <h2>Visit Us</h2>
            <address>
              Shiva Shiksha Sadan<br />
              Dev Nagar, Sonipat<br />
              Haryana 131001
            </address>

              <p>
                Phone: <a>0130-2242451, 2253385</a>
              </p>
           
           
              <p>
                Email: <a>info@shivashikshasadan.com</a>
              </p>
         

            <a
              className="shiva-footer__directions"
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Get Directions
            </a>
          </div>

          <iframe
            className="shiva-footer__map"
            src={mapUrl}
            title="Google Maps location for Shiva Shiksha Sadan, Sonipat"
            loading="lazy"
            allowFullScreen
          />
        </section>
      </div>

      <div className="shiva-footer__bar">
        <div className="shiva-footer__container shiva-footer__bar-content">
          <p>
            © {new Date().getFullYear()} Shiva Shiksha Sadan, Sonipat.
            All rights reserved.
          </p>

          <div className="shiva-footer__socials" id="shiva-footer-social">
            <span>Connect with us</span>
            {socials.map(({ name, icon, color, href }) => (
              <a
                key={name}
                className={`shiva-footer__social shiva-footer__social--${color}`}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
              >
                <i className={`fab fa-${icon}`} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <a
        href={whatsappUrl}
        className="whatsapp-sticky-btn"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Shiva Shiksha Sadan on WhatsApp"
      >
        <img src="/assets/img/whatsapp.svg" alt="" />
      </a>
    </footer>
  );
}
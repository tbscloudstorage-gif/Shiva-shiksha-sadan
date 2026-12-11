
interface MainPageProps {
  pdfUrl: string;
  coverImage: string;
  title?: string;
}

export default function MainPage({
  pdfUrl,
  coverImage,
  title = "School Document",
}: MainPageProps) {
  const pdfPath = pdfUrl.startsWith("/")
    ? pdfUrl
    : `/${pdfUrl}`;

  return (
    <section className="magazine-section">
      <div className="container">

        {/* Desktop PDF Viewer */}
        <div className="magazine-desktop">
          <iframe
            src={pdfPath}
            title={title}
            width="100%"
            height="800px"
            style={{
              border: "none",
              borderRadius: "8px",
            }}
          />
        </div>

        {/* Mobile Cover Image */}
        <div className="magazine-mobile">
          <img
            src={coverImage}
            alt={`${title} Cover`}
            className="magazine-cover"
          />

          <a
            href={pdfPath}
            target="_blank"
            rel="noopener noreferrer"
            className="magazine-open-btn"
          >
            Open PDF
          </a>
        </div>
        <div className="magazine-section d-flex justify-content-center gap-3 mt-4">
           <a
            href= "https://www.flipsnack.com/eshivanjali/e-shivanjali.html"
            target="_blank"
            rel="noopener noreferrer"
            className="it-btn-yellow"
          >
           View 2020 Magazine
          </a>
           <a
            href= "https://online.anyflip.com/cxjag/lsox/mobile/index.html"
            target="_blank"
            rel="noopener noreferrer"
            className="it-btn-yellow"
          >
           View 2021 Magazine
          </a>
           <a
            href= "https://online.anyflip.com/gfunp/wsfv/mobile/index.html"
            target="_blank"
            rel="noopener noreferrer"
            className="it-btn-yellow"
          >
           View 2022 Magazine
          </a>
           <a
            href= "https://heyzine.com/flip-book/dbc6037b95.html"
            target="_blank"
            rel="noopener noreferrer"
            className="it-btn-yellow"
          >
           View 2023 Magazine
          </a>
           <a
            href={pdfPath}
            target="_blank"
            rel="noopener noreferrer"
            className="it-btn-yellow"
          >
           View 2024 Magazine
          </a>
        </div>

      </div>
    </section>
  );
}

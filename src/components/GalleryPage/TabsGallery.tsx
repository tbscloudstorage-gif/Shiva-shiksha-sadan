
import { useState } from "react";

type Category = "All" |"Pre-primary" | "Learning Spaces" | "Sports" | "Activities" | "Wall of Fame";

interface GalleryImage {
  id: number;
  image: string;
  category: Exclude<Category, "All">;
}

const galleryImages: GalleryImage[] = [
  {
    id: 1,
    image: "/assets/img/gallery/pri-1.jpg",
    category: "Pre-primary",
  },
  {
    id: 2,
    image: "/assets/img/gallery/pri-2.jpg",
    category: "Pre-primary",
  },
  {
    id: 3,
    image: "/assets/img/gallery/sp-1.jpg",
    category: "Sports",
  },
  {
    id: 4,
    image: "/assets/img/gallery/ac-3.JPG",
    category: "Activities",
  },
  {
    id: 5,
    image: "/assets/img/gallery/sp-6.png",
    category: "Sports",
  },
  {
    id: 6,
    image: "/assets/img/gallery/1.png",
    category: "Activities",
  },
   {
    id: 7,
    image: "/assets/img/gallery/ac-44.png",
    category: "Activities",
  },
   {
    id: 8,
    image: "/assets/img/gallery/kids-1.JPG",
    category: "Pre-primary",
  },
   {
    id: 9,
    image: "/assets/img/gallery/pp-1.png",
    category: "Pre-primary",
  },
    {
    id: 10,
    image: "/assets/img/gallery/kids-2.JPG",
    category: "Pre-primary",
  },
   {
    id: 11,
    image: "/assets/img/gallery/kids-5.png",
    category: "Pre-primary",
  },
    {
    id: 12,
    image: "/assets/img/gallery/sp-22.JPG",
    category: "Sports",
  },
    {
    id: 13,
    image: "/assets/img/gallery/sp-32.png",
    category: "Activities",
  },
  {
    id: 14,
    image: "/assets/img/gallery/sp-444.png",
    category: "Activities",
  },
    {
    id: 15,
    image: "/assets/img/gallery/17.JPG",
    category: "Sports",
  },
    {
    id: 16,
    image: "/assets/img/gallery/18.JPG",
    category: "Sports",
  },
   {
    id: 17,
    image: "/assets/img/gallery/19.JPG",
    category: "Sports",
  },
   {
    id: 18,
    image: "/assets/img/gallery/20.JPG",
    category: "Pre-primary",
  },
   {
    id: 19,
    image: "/assets/img/gallery/22.JPG",
    category: "Pre-primary",
  },
    {
    id:20,
    image: "/assets/img/gallery/23.JPG",
    category: "Pre-primary",
  },
  {
    id:21,
    image: "/assets/img/gallery/25.png",
    category: "Learning Spaces",
  },
   {
    id:22,
    image: "/assets/img/gallery/28.png",
    category: "Learning Spaces",
  },
   {
    id:23,
    image: "/assets/img/gallery/30.JPG",
    category: "Learning Spaces",
  },
    {
    id:24,
    image: "/assets/img/gallery/31.JPG",
    category: "Learning Spaces",
  },
 {
    id:25,
    image: "/assets/img/gallery/wof-1.JPG",
    category: "Wall of Fame",
  },
   {
    id:26,
    image: "/assets/img/gallery/wof-2.jpg",
    category: "Wall of Fame",
  },
   {
    id:27,
    image: "/assets/img/gallery/wof-3.JPG",
    category: "Wall of Fame",
  },
   {
    id:28,
    image: "/assets/img/gallery/wof-4.JPG",
    category: "Wall of Fame",
  },
   {
    id:29,
    image: "/assets/img/gallery/wof-5.JPG",
    category: "Wall of Fame",
  },
   {
    id:30,
    image: "/assets/img/gallery/wof-6.jpeg",
    category: "Wall of Fame",
  },
  {
    id:31,
    image: "/assets/img/about/gallery-23.jpeg",
    category: "Pre-primary",
  },
   {
    id:32,
    image: "/assets/img/about/gallery-24.jpeg",
    category: "Pre-primary",
  },
   {
    id:33,
    image: "/assets/img/about/gallery-25.jpeg",
    category: "Pre-primary",
  },
  {
    id:34,
    image: "/assets/img/about/gallery-26.jpeg",
    category: "Pre-primary",
  },
   {
    id:35,
    image: "/assets/img/about/gallery-27.jpeg",
    category: "Pre-primary",
  },
    {
    id:36,
    image: "/assets/img/about/gallery-28.jpeg",
    category: "Pre-primary",
  },
];

export default function Gallery() {
  const [activeTab, setActiveTab] = useState<Category>("All");

  const tabs: Category[] = ["All","Pre-primary" , "Learning Spaces","Sports", "Activities" ,"Wall of Fame"];

  const filteredImages =
    activeTab === "All"
      ? galleryImages
      : galleryImages.filter(
          (item) => item.category === activeTab
        );

  return (
    <section className="school-gallery-section">
      <div className="container">
        <div className="school-gallery-heading">
          <h4 className="mb-2 it-breadcrumb-title it-split-text it-split-in-right">Explore Our School Gallery</h4>
          <p>
            Discover memorable moments from our sports
            activities, student clubs, and school life.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="school-gallery-tabs">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              className={`school-gallery-tab ${
                activeTab === tab ? "active" : ""
              }`}
              onClick={() => setActiveTab(tab)}
              aria-pressed={activeTab === tab}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Gallery Images */}
        <div className="school-gallery-grid">
          {filteredImages.map((item) => (
            <div
              className="school-gallery-item"
              key={item.id}
            >
              <img
                src={item.image}
                alt={`${item.category} activity`}
                loading="lazy"
              />
              <div className="school-gallery-overlay">
                <span>{item.category}</span>
              </div>
            </div>
          ))}
        </div>

        {filteredImages.length === 0 && (
          <p className="school-gallery-empty">
            No images available in this category.
          </p>
        )}
      </div>
    </section>
  );
}

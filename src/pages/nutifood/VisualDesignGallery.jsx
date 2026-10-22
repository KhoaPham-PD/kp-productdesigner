import exploreStoreImage from "../../assets/images/nutifood/explore-store.png";
import productsDetailImage from "../../assets/images/nutifood/products-detail.png";
import bmiImage from "../../assets/images/nutifood/bmi.png";
import "./visual-design-gallery.css";

const productViews = [
  {
    id: "view-1",
    label: "Explore the Virtual Store",
    description: "Explore the 360° store with guidance from a virtual assistant.",
    image: exploreStoreImage,
  },
  {
    id: "view-2",
    label: "Discover and Shop Products",
    description: "Browse products, view details, and choose a convenient way to purchase.",
    image: productsDetailImage,
  },
  {
    id: "view-3",
    label: "Personalized Nutrition Guidance",
    description: "Check your BMI and receive product recommendations tailored to your nutritional needs.",
    image: bmiImage,
  },
];

export default function VisualDesignGallery() {
  return (
    <div className="nuti-visual-gallery">
      {productViews.map((view) => (
        <section className="nuti-visual-group" key={view.id}
          aria-labelledby={`nuti-visual-${view.id}`}>
          <div className="nuti-visual-heading">
            <h3 id={`nuti-visual-${view.id}`}>{view.label}</h3>
            <p>{view.description}</p>
          </div>
          <img src={view.image} alt={view.label} loading="lazy" decoding="async" />
        </section>
      ))}
    </div>
  );
}

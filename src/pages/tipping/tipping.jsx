import { medigoCaseStudies } from "../../data/medigo-case-studies";
import CaseStudy from "../medigo/CaseStudy";
import "./tipping.css";
import artwork0 from "../../assets/images/medigo/tipping/673c2a580385cf811794e688_9843-p-1600.png";
import artwork1 from "../../assets/images/medigo/tipping/chart.png";
import artwork2 from "../../assets/images/medigo/tipping/User-Flow.png";
import artwork3 from "../../assets/images/medigo/tipping/screen-2.png";
import artwork4 from "../../assets/images/medigo/tipping/screen-3.png";
import artwork5 from "../../assets/images/medigo/tipping/screen-4.png";
import artwork6 from "../../assets/images/medigo/tipping/screen-6.png";
import artwork7 from "../../assets/images/medigo/tipping/screen-7.png";
import artwork8 from "../../assets/images/medigo/tipping/screen-8.png";
import artwork9 from "../../assets/images/medigo/tipping/screen-9.png";
import artwork10 from "../../assets/images/medigo/tipping/screen-10.png";
import artwork11 from "../../assets/images/medigo/tipping/Chart2.png";

const caseStudyTitle = medigoCaseStudies.find((study) => study.href === "/tipping").title;

export default function Tipping() {
  return (
    <CaseStudy slug="tipping" title={caseStudyTitle} minutes={5}>
      <section className="project-section case-study-section" aria-labelledby="tipping-section-0" data-reveal-group>
        <h2 className="section-title" id="tipping-section-0" data-reveal="up">{"Project Overview"}</h2>
        <div className="case-study-body">
          <p className="section-content">{"The tip feature for online doctor consultations is designed to allow customers to directly reward doctors as a way of expressing their satisfaction after a consultation. This idea arose from the high satisfaction rate among customers, with many choosing to revisit the same doctors simply to express their gratitude for excellent service."}</p>
          <p className="section-content">{"The primary goal of this project is to motivate doctors to enhance the quality of their services while increasing their income, and at the same time, provide customers with a way to rate and reward doctors when they feel satisfied."}</p>
          <img src={artwork0} alt={`${caseStudyTitle} — 673c2a580385cf811794e688 9843 p 1600`} loading="lazy" decoding="async" />
          <h3 className="case-study-heading">{"Key Objectives"}</h3>
          <ul className="content-list">
          <li className="list-content">{"Allow customers to tip doctors if they rate the service as \"Very Satisfied\" or \"Satisfied."}</li>
          <li className="list-content">{"Provide doctors with a monthly income tracking system that includes additional tips."}</li>
          <li className="list-content">{"Display income data, including tips, on the admin dashboard.."}</li>
          </ul>
        </div>
      </section>
      <section className="project-section case-study-section" aria-labelledby="tipping-section-1" data-reveal-group>
        <h2 className="section-title" id="tipping-section-1" data-reveal="up">{"Key Metrics and Challenges"}</h2>
        <div className="case-study-body">
          <h3 className="case-study-heading">{"Key Metrics"}</h3>
          <p className="section-content">{"A total of 220 successful doctor consultation orders were completed, meaning these orders were successfully processed without any issues."}</p>
          <p className="section-content">{"Out of these successful consultations, 106 were rated as satisfactory by customers. This shows that a significant portion of customers were happy with the service they received."}</p>
          <img src={artwork1} alt={`${caseStudyTitle} — chart`} loading="lazy" decoding="async" />
          <p className="case-study-caption">{"Number of successful orders and orders with a customer satisfaction rating in January"}</p>
          <ul className="case-study-legend">
          <li>
          <span className="case-study-swatch" style={{ backgroundColor: "#373aff" }} aria-hidden="true" />{"Doctor consultation order successful"}</li>
          <li>
          <span className="case-study-swatch" style={{ backgroundColor: "#fc192e" }} aria-hidden="true" />{"Successful orders rated as satisfactory by customers"}</li>
          </ul>
          <h3 className="case-study-heading">{"Insight"}</h3>
          <ul className="content-list">
          <li className="list-content">{"The percentage of successful orders rated as satisfactory is about 48.18% of the total successful orders."}</li>
          <li className="list-content">{"This is a crucial indicator for assessing the quality of service and customer experience, showing that the majority of consultations provided a positive experience for customers."}</li>
          <li className="list-content">{"During our monitoring of doctor consultation orders, we discovered an interesting trend: some customers are willing to pay for another consultation just to say, \"Thank you, doctor,\" without seeking any additional advice."}</li>
          </ul>
          <h3 className="case-study-heading">{"Challenges"}</h3>
          <ul className="content-list">
          <li className="list-content">{"How can we ensure that the tipping feature does not negatively impact the customer experience when using the app?"}</li>
          <li className="list-content">{"Balancing the encouragement for customers to leave a tip without creating a sense of obligation or pressure is key."}</li>
          </ul>
        </div>
      </section>
      <section className="project-section case-study-section" aria-labelledby="tipping-section-2" data-reveal-group>
        <h2 className="section-title" id="tipping-section-2" data-reveal="up">{"Doctor tip feature concept"}</h2>
        <div className="case-study-body">
          <p className="section-content">{"Based on collected insights:"}</p>
          <ul className="content-list">
          <li className="list-content">{"48.18% of successful consultations are rated as \"Satisfied\" or \"Very Satisfied,\" reflecting a relatively moderate level of customer satisfaction with the doctor consultation services."}</li>
          <li className="list-content">{"Some customers are willing to pay to schedule another consultation just to express their gratitude, without seeking further advice. This reflects their desire to acknowledge and appreciate the quality of service provided by the doctors."}</li>
          </ul>
          <p className="section-content">{"Objectives of the doctor tip feature:"}</p>
          <ul className="content-list">
          <li className="list-content">{"Provide an easy and direct way for customers to express their satisfaction without needing to book another consultation."}</li>
          <li className="list-content">{"Increase doctors' earnings while encouraging them to maintain and improve service quality."}</li>
          <li className="list-content">{"Enhance customer experience by allowing them to show gratitude and recognition for the excellent service they received."}</li>
          </ul>
          <h3 className="case-study-heading">{"Implementation of the doctor tip feature"}</h3>
          <p className="section-content">{"Subtle encouragement, no pressure"}</p>
          <ul className="content-list">
          <li className="list-content">{"After a consultation ends and the customer rates the service as \"Very Satisfied\" or \"Satisfied,\" a gentle notification could appear: “Thank you for using our service. If you’d like, you can tip the doctor to show your appreciation.”"}</li>
          <li className="list-content">{"Ensure that the suggestion is non-obligatory and free of pressure just a polite nudge."}</li>
          </ul>
          <p className="section-content">{"Simple interface"}</p>
          <ul className="content-list">
          <li className="list-content">{"Create a simple popup after the customer rates the service, allowing them to choose a tip amount or enter a custom amount."}</li>
          <li className="list-content">{"Suggested tip amounts (e.g.,10.000 VND, 20.000 VND, 30.000 VND, ...) can be provided for convenience, with an option to enter a different amount if desired."}</li>
          </ul>
          <p className="section-content">{"Flexible payment options"}</p>
          <ul className="content-list">
          <li className="list-content">{"Allow customers to pay tips through familiar methods like e-wallets."}</li>
          <li className="list-content">{"Ensure the payment process is straightforward and quick to avoid disrupting the customer’s experience."}</li>
          </ul>
          <p className="section-content">{"Tip notification for doctors"}</p>
          <ul className="content-list">
          <li className="list-content">{"Doctors will receive a dedicated notification about the tip after each consultation, helping them recognize the appreciation from their customers."}</li>
          <li className="list-content">{"Provide doctors with a monthly income overview, including tips, so they have a clear understanding of their additional earnings."}</li>
          </ul>
        </div>
      </section>
      <section className="project-section case-study-section" aria-labelledby="tipping-section-3" data-reveal-group>
        <h2 className="section-title" id="tipping-section-3" data-reveal="up">{"User Flow"}</h2>
        <div className="case-study-body">
          <img src={artwork2} alt={`${caseStudyTitle} — User Flow`} loading="lazy" decoding="async" />
        </div>
      </section>
      <section className="project-section case-study-section" aria-labelledby="tipping-section-4" data-reveal-group>
        <h2 className="section-title" id="tipping-section-4" data-reveal="up">{"Visual Design"}</h2>
        <div className="case-study-body">
          <p className="section-content">{"Here are some of the final design screens that we share"}</p>
          <div className="case-study-gallery">
          <img src={artwork3} alt={`${caseStudyTitle} — interface screen 2`} loading="lazy" decoding="async" />
          <img src={artwork4} alt={`${caseStudyTitle} — interface screen 3`} loading="lazy" decoding="async" />
          <img src={artwork5} alt={`${caseStudyTitle} — interface screen 4`} loading="lazy" decoding="async" />
          </div>
          <div className="case-study-gallery">
          <img src={artwork6} alt={`${caseStudyTitle} — interface screen 6`} loading="lazy" decoding="async" />
          <img src={artwork7} alt={`${caseStudyTitle} — interface screen 7`} loading="lazy" decoding="async" />
          <img src={artwork8} alt={`${caseStudyTitle} — interface screen 8`} loading="lazy" decoding="async" />
          <img src={artwork9} alt={`${caseStudyTitle} — interface screen 9`} loading="lazy" decoding="async" />
          <img src={artwork10} alt={`${caseStudyTitle} — interface screen 10`} loading="lazy" decoding="async" />
          </div>
        </div>
      </section>
      <section className="project-section case-study-section" aria-labelledby="tipping-section-5" data-reveal-group>
        <h2 className="section-title" id="tipping-section-5" data-reveal="up">{"Assessing and Monitoring Feature Effectiveness"}</h2>
        <div className="case-study-body">
          <h3 className="case-study-heading">{"Monitoring"}</h3>
          <p className="section-content">{"Track the percentage of customers who use the tip feature after rating \"Very Satisfied\" or \"Satisfied.\""}</p>
          <p className="section-content">{"Measure any increase in the percentage of \"Very Satisfied\" ratings following the introduction of the tip feature. Measure any increase in the percentage of \"Very Satisfied\" ratings following the introduction of the tip feature."}</p>
          <h3 className="case-study-heading">{"Detailed metrics  for February, March, and April, 2024"}</h3>
          <img src={artwork11} alt={`${caseStudyTitle} — Chart2`} loading="lazy" decoding="async" />
          <p className="case-study-caption">{"Number of successful orders and orders with a customer satisfaction rating in Fed, Mar, Apr"}</p>
          <ul className="case-study-legend">
          <li>
          <span className="case-study-swatch" style={{ backgroundColor: "#373aff" }} aria-hidden="true" />{"Successful order"}</li>
          <li>
          <span className="case-study-swatch" style={{ backgroundColor: "#fc192e" }} aria-hidden="true" />{"Successful orders are rated satisfactory"}</li>
          </ul>
          <p className="section-content">{"With the metrics collected over the 3 months after implementing the feature:"}</p>
          <p className="section-content">{"February"}</p>
          <ul className="content-list">
          <li className="list-content">{"The total number of successful consultations is 255, with 170 rated as \"Satisfied,\" accounting for 66.67%."}</li>
          <li className="list-content">{"On average, 20-22 orders received tips in February."}</li>
          </ul>
          <p className="section-content">{"March"}</p>
          <ul className="content-list">
          <li className="list-content">{"The total number of successful consultations is 256, with 155 rated as \"Satisfied,\" accounting for 60.55%."}</li>
          <li className="list-content">{"On average, 11-12 orders received tips in March."}</li>
          </ul>
          <p className="section-content">{"April"}</p>
          <ul className="content-list">
          <li className="list-content">{"The total number of successful consultations is 256, with 175 rated as \"Satisfied,\" accounting for 68.36%."}</li>
          <li className="list-content">{"On average, 25-26 orders received tips in April."}</li>
          </ul>
          <h3 className="case-study-heading">{"Comparison of data before and after implementing the feature"}</h3>
          <p className="section-content">{"In January, the total number of successful orders was 220, and the number of orders rated as satisfactory was 106, accounting for 48.18%, which is a relatively low average satisfaction rate. After implementation, the average customer satisfaction rate over the 3 months increased by approximately 35.3% compared to January."}</p>
          <p className="section-content">{"Additionally, on average, in the 3 months (February, March, April), the number of orders that customers tipped the doctor to show satisfaction with the service was between 19 and 20 orders, with tip amounts ranging from 20,000 VND to 50,000 VND."}</p>
          <p className="section-content">{"The number of orders with higher satisfaction has also increased, indicating that the addition of tips has contributed to motivating doctors to provide better customer care, improving their income. This also enhances the customer experience when using Medigo's doctor consultation services."}</p>
        </div>
      </section>
    </CaseStudy>
  );
}

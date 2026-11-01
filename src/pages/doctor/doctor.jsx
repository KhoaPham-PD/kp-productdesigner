import { medigoCaseStudies } from "../../data/medigo-case-studies";
import CaseStudy from "../medigo/CaseStudy";
import ConsultationChart from '../tipping/ConsultationChart';
import "./doctor.css";
import artwork0 from "../../assets/images/medigo/doctor/Cons-doctor.png";
import artwork2 from "../../assets/images/medigo/doctor/user-flow-cons.png";
import artwork3 from "../../assets/images/medigo/doctor/screen-2.png";
import artwork4 from "../../assets/images/medigo/doctor/screen-3.png";
import artwork5 from "../../assets/images/medigo/doctor/screen-6.png";
import artwork6 from "../../assets/images/medigo/doctor/screen-4.png";
import artwork7 from "../../assets/images/medigo/doctor/screen-7.png";
import artwork8 from "../../assets/images/medigo/doctor/screen-8.png";

const caseStudyTitle = medigoCaseStudies.find((study) => study.href === "/doctor").title;

// Preserve the numeric labels from the original Q2 and Q3 chart artwork.
const appointmentMetrics = {
  q2: [
    { month: 'April', successful: 172, cancelled: 35 },
    { month: 'May', successful: 139, cancelled: 36 },
    { month: 'June', successful: 160, cancelled: 38 },
  ],
  q3: [
    { month: 'July', successful: 190, cancelled: 22 },
    { month: 'August', successful: 154, cancelled: 18 },
    { month: 'September', successful: 178, cancelled: 20 },
  ],
};
const appointmentSeries = [
  { key: 'successful', label: 'Successful Consultations' },
  { key: 'cancelled', label: 'Cancelled Consultations' },
];

export default function Doctor() {
  return (
    <CaseStudy slug="doctor" title={caseStudyTitle} minutes={8}>
      <section className="project-section case-study-section" aria-labelledby="doctor-section-0" data-reveal-group>
        <h2 className="section-title" id="doctor-section-0" data-reveal="up">{"Project Overview"}</h2>
        <div className="case-study-body">
          <p className="section-content">{"The doctor consultation feature on Medigo makes it easy for users to connect directly with experienced, specialized doctors for real-time medical advice and support. Whether they have questions about symptoms, need guidance on treatment options, or simply want a second opinion, users can access trusted healthcare professionals anytime, anywhere."}</p>
          <img src={artwork0} alt={`${caseStudyTitle} — Cons doctor`} loading="lazy" decoding="async" />
          <h3 className="case-study-heading">{"Follow these steps to consult a doctor:"}</h3>
          <ul className="content-list">
          <li className="list-content">{"Select a Doctor Choose from a wide range of specialists—such as internal medicine, pediatrics, surgery, and more—with detailed profiles, experience, and user reviews."}</li>
          <li className="list-content">{"Pay with MoMo E-Wallet After selecting a doctor, complete your payment quickly and securely via the MoMo e-wallet, right within the app."}</li>
          <li className="list-content">{"Connect with a Doctor The system will automatically match you with your selected doctor or the most suitable available specialist."}</li>
          <li className="list-content">{"View Consultation History Talk to the doctor via chat or video call. Receive real-time medical advice, prescriptions, test requests, and care instructions—all stored in-app."}</li>
          <li className="list-content">{"Start the Consultation Easily access and manage all past consultations and health records for long-term tracking and better health management."}</li>
          <li className="list-content">{"Rate and Give Feedback After each session, leave a rating and comment to help improve service quality and guide other users in choosing a doctor."}</li>
          </ul>
        </div>
      </section>
      <section className="project-section case-study-section" aria-labelledby="doctor-section-1" data-reveal-group>
        <h2 className="section-title" id="doctor-section-1" data-reveal="up">{"Metrics Collected"}</h2>
        <div className="case-study-body">
          <h3 className="case-study-heading">{"The current doctor consultation booking flow on Medigo:"}</h3>
          <p className="section-content">{"Once users select a suitable doctor, they proceed with payment via e-wallet. Afterward, the system will connect them with an available doctor. In cases where the system cannot establish a connection with a doctor within the designated time, it automatically refunds the payment to the user’s e-wallet."}</p>
          <p className="section-content">{"After launching this feature and reviewing order data, we noticed that the refund rate reached 22.25% in Q2."}</p>
          <ConsultationChart title="Doctor consultation volume in Q2" data={appointmentMetrics.q2} series={appointmentSeries} className="appointment-chart" />
          <p className="case-study-caption">{"Doctor consultation volume in Q2"}</p>
          <ul className="case-study-legend">
          <li>
          <span className="case-study-swatch" style={{ backgroundColor: "#373aff" }} aria-hidden="true" />{"Successful Consultations"}</li>
          <li>
          <span className="case-study-swatch" style={{ backgroundColor: "#fc192e" }} aria-hidden="true" />{"Cancelled Consultations"}</li>
          </ul>
          <h3 className="case-study-heading">{"What are the possible reasons for this?"}</h3>
          <ul className="content-list">
          <li className="list-content">{"The doctor the user wants to consult is currently unavailable."}</li>
          <li className="list-content">{"No available doctors at the time requested by the user."}</li>
          <li className="list-content">{"System error."}</li>
          <li className="list-content">{"There are also some additional reasons."}</li>
          </ul>
          <p className="section-content">{"So, what are the solutions?"}</p>
        </div>
      </section>
      <section className="project-section case-study-section" aria-labelledby="doctor-section-2" data-reveal-group>
        <h2 className="section-title" id="doctor-section-2" data-reveal="up">{"How to solve the problem?"}</h2>
        <div className="case-study-body">
          <p className="section-content">{"Our proposed solution allows users to purchase consultation credits. Users can buy either a single credit or multiple credits depending on their needs, paying directly through an e-wallet."}</p>
          <p className="section-content">{"Once a credit is purchased, the system will use one consultation credit to begin searching for a suitable doctor. If no doctor is available, the user's consultation credit remains intact for future use. All purchased consultation credits are stored, and users can easily track their remaining credits in the Medigo app."}</p>
          <h3 className="case-study-heading">{"Benefits for Medigo Users:"}</h3>
          <ul className="content-list">
          <li className="list-content">{"Increased flexibility and convenience Allowing users to purchase multiple consultation credits based on their needs gives them greater control over their healthcare services. This solution also reduces waiting time during checkout since the consultation credit has already been pre-purchased."}</li>
          <li className="list-content">{"Higher user retention When users have available credits ready to use, they are more likely to return to the Medigo app. This approach not only increases the frequency of use but also strengthens their long-term connection with the app."}</li>
          </ul>
        </div>
      </section>
      <section className="project-section case-study-section" aria-labelledby="doctor-section-3" data-reveal-group>
        <h2 className="section-title" id="doctor-section-3" data-reveal="up">{"User Flow"}</h2>
        <div className="case-study-body">
          <img src={artwork2} alt={`${caseStudyTitle} — user flow cons`} loading="lazy" decoding="async" />
        </div>
      </section>
      <section className="project-section case-study-section" aria-labelledby="doctor-section-4" data-reveal-group>
        <h2 className="section-title" id="doctor-section-4" data-reveal="up">{"Visual Design"}</h2>
        <div className="case-study-body">
          <p className="section-content">{"Here are some of the final design screens that we share"}</p>
          <div className="case-study-gallery doctor-visual-gallery">
          <img src={artwork3} alt={`${caseStudyTitle} — interface screen 2`} loading="lazy" decoding="async" />
          <img src={artwork4} alt={`${caseStudyTitle} — interface screen 3`} loading="lazy" decoding="async" />
          <img src={artwork5} alt={`${caseStudyTitle} — interface screen 6`} loading="lazy" decoding="async" />
          <img src={artwork6} alt={`${caseStudyTitle} — interface screen 4`} loading="lazy" decoding="async" />
          <img src={artwork7} alt={`${caseStudyTitle} — interface screen 7`} loading="lazy" decoding="async" />
          <img src={artwork8} alt={`${caseStudyTitle} — interface screen 8`} loading="lazy" decoding="async" />
          </div>
        </div>
      </section>
      <section className="project-section case-study-section" aria-labelledby="doctor-section-5" data-reveal-group>
        <h2 className="section-title" id="doctor-section-5" data-reveal="up">{"Monitoring and Evaluation of feature implementation"}</h2>
        <div className="case-study-body">
          <h3 className="case-study-heading">{"Results of feature implementation:"}</h3>
          <p className="section-content">{"Before implementation, the refund rate in Q2 was 22.25%. After applying the new feature in Q3, this rate significantly dropped to 10.24%, meeting the targeted objective."}</p>
          <p className="section-content">{"Additionally, the success rate of doctor consultation bookings increased by 8%, from 81.8% to 89.8%, demonstrating a considerable improvement in connecting users with specialized doctors."}</p>
          <h3 className="case-study-heading">{"Detailed metrics in Q3:"}</h3>
          <ConsultationChart title="Doctor consultation volume in Q3" data={appointmentMetrics.q3} series={appointmentSeries} className="appointment-chart" />
          <p className="case-study-caption">{"Doctor consultation volume in Q3"}</p>
          <ul className="case-study-legend">
          <li>
          <span className="case-study-swatch" style={{ backgroundColor: "#373aff" }} aria-hidden="true" />{"Successful Consultations"}</li>
          <li>
          <span className="case-study-swatch" style={{ backgroundColor: "#fc192e" }} aria-hidden="true" />{"Cancelled Consultations"}</li>
          </ul>
          <h3 className="case-study-heading">{"Potential Risks"}</h3>
          <ul className="content-list">
          <li className="list-content">{"Users purchasing consultation sessions but not utilizing them: Solution: We will send periodic reminders through the app, encouraging users to return and use their remaining consultation credits. This ensures they do not miss opportunities for healthcare consultations."}</li>
          <li className="list-content" data-reveal="none" style={{ opacity: 1 }}>{"Solution: Conduct surveys to assess the quality of consultations, gathering feedback from users after each session to improve the service. This feedback will help enhance care quality and ensure user satisfaction."}</li>
          </ul>
        </div>
      </section>
    </CaseStudy>
  );
}

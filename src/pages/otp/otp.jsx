import { medigoCaseStudies } from "../../data/medigo-case-studies";
import CaseStudy from "../medigo/CaseStudy";
import "./opt.css";
import artwork0 from "../../assets/images/medigo/otp/data.avif";
import artwork1 from "../../assets/images/medigo/otp/671cff616dc441bf17c0b5cf_12086-p-1600.png";
import artwork2 from "../../assets/images/medigo/otp/questions.avif";
import artwork3 from "../../assets/images/medigo/otp/user_flow.avif";

const caseStudyTitle = medigoCaseStudies.find((study) => study.href === "/otp").title;

export default function Otp() {
  return (
    <CaseStudy slug="otp" title={caseStudyTitle} minutes={5}>
      <section className="project-section case-study-section" aria-labelledby="otp-section-0" data-reveal-group>
        <h2 className="section-title" id="otp-section-0" data-reveal="up">{"Project Overview"}</h2>
        <div className="case-study-body">
          <h3 className="case-study-heading">{"The login/signup feature. Why the alteration?"}</h3>
          <p className="section-content">{"When we first launched the Medigo application, our login and registration process was designed to be straightforward. Users only needed to enter their phone number to receive an OTP code via SMS, which would allow them to access the app upon entry of the code."}</p>
          <p className="section-content">{"However, sending OTP codes incurs a fee for our company, and these costs have been steadily increasing each month. Additionally, it's important to note that not all logged-in users ultimately make purchases."}</p>
          <p className="section-content">{"Additionally, it's important to note that not all logged-in users ultimately make purchases."}</p>
          <img src={artwork0} alt={`${caseStudyTitle} — data`} loading="lazy" decoding="async" />
          <h3 className="case-study-heading">{"A little related data I can show everyone"}</h3>
          <p className="section-content">{"I use the Google Analytics tool to monitor event counts, including the frequency of user logins and OTP requests. Due to data confidentiality requirements, this information will be blurred to ensure privacy."}</p>
        </div>
      </section>
      <section className="project-section case-study-section" aria-labelledby="otp-section-1" data-reveal-group>
        <h2 className="section-title" id="otp-section-1" data-reveal="up">{"What are the causes?"}</h2>
        <div className="case-study-body">
          <h3 className="case-study-heading">{"The way I investigated the root cause of the issue"}</h3>
          <p className="section-content">{"I use Google Analytics tool to track the number of users and clicks on the OTP code sending button. In addition, I also check the number of logged in/registered users and the number of orders during the period from Oct 2023 - Dec 2023. I found something very interesting based on these figures."}</p>
        </div>
      </section>
      <section className="project-section case-study-section" aria-labelledby="otp-section-2" data-reveal-group>
        <h2 className="section-title" id="otp-section-2" data-reveal="up">{"My findings"}</h2>
        <div className="case-study-body">
          <p className="section-content">{"Medigo has 2 platforms: app and web/mobile web (the platform that brings our main number of orders is the app). Reducing SMS OTP costs will need to be improved on both platforms but must ensure it does not affect the current number of orders. Therefore, I decided to first improve on the web/mobile web platform because the number of orders here is relatively small but the number of users receiving SMS OTP is relatively large."}</p>
          <h3 className="case-study-heading">{"Find out what's going on"}</h3>
          <ul className="content-list">
          <li className="list-content">{"Our current web interface has too many places that require users to log in in an unnecessary and quite unreasonable way, with the amount of traffic to our site ranging from 450k - 500k per month, we have to pay 1 Approximate amount for this.  \"Once again, our goal is to optimize the cost of sending SMS OTP\""}</li>
          <li className="list-content">{"On the interface product items, there are 2 buttons ''Add to cart\" and \"Buy now\" and when the user clicks on these 2 buttons, they are asked to log in, which is quite reasonable. But when I look at the number of successful orders And the number of users receiving OTP is a terrible difference.  The time from user flow redesign to release was 5 days."}</li>
          </ul>
          <img src={artwork1} alt={`${caseStudyTitle} — 671cff616dc441bf17c0b5cf 12086 p 1600`} loading="lazy" decoding="async" />
          <h3 className="case-study-heading">{"Identify the issue and plan the solution"}</h3>
          <p className="section-content">{"First, I will solve this problem on the web/mobile web first (You can quickly look at the huge difference between the number of orders and the number of logged in/registered users)."}</p>
          <p className="section-content">{"Review the full user flow to identify points where login or registration might be unnecessary."}</p>
          <p className="section-content">{"The reason is that not every visitor to our website will necessarily make a purchase. They may browse, compare prices with competitors' sites... so I decided to change the traffic flow to allow users to browse the website comfortably, only requiring them to register/login when they decide to make a purchase."}</p>
          <h3 className="case-study-heading">{"Monitor and check results"}</h3>
          <p className="section-content">{"After 1 month of changing the user flow and the location of the buttons is not reasonable. I check results from Google Analytics and Microsoft Clarity to track metrics and user engagement after changing user flows."}</p>
          <p className="section-content">{"Tracking user behavior ensures that changes to new user flows do not impact the existing user experience and order flow."}</p>
          <p className="section-content">{"Result: In November, our order volume remained stable. While the number of OTP messages sent to users has decreased, the reduction is minimal. There remains a substantial gap between the number of OTPs sent for login/registration and the actual number of orders placed. Additionally, OTP messaging costs have not shown significant change."}</p>
        </div>
      </section>
      <section className="project-section case-study-section" aria-labelledby="otp-section-3" data-reveal-group>
        <h2 className="section-title" id="otp-section-3" data-reveal="up">{"New solution for improvement"}</h2>
        <div className="case-study-body">
          <p className="section-content">{"Medigo has 2 platforms: app and web/mobile web (the platform that brings our main number of orders is the app). Reducing SMS OTP costs will need to be improved on both platforms but must ensure it does not affect the current number of orders. Therefore, I decided to first improve on the web/mobile web platform because the number of orders here is relatively small but the number of users receiving SMS OTP is relatively large."}</p>
          <img src={artwork2} alt={`${caseStudyTitle} — questions`} loading="lazy" decoding="async" />
          <h3 className="case-study-heading">{"Questions raised:"}</h3>
          <p className="section-content">{"The results after changing the user flow were not positive, we were forced to find a new direction to reduce costs and based on the data obtained in the previous changes I can make hypotheses as well as some questions."}</p>
          <ul className="content-list">
          <li className="list-content">{"Is the number of users re-logging in the cause of this unusually high login status?"}</li>
          <li className="list-content">{"Does the unusual increase in users logging in/registering have anything to do with being infiltrated by bad guys from outside?"}</li>
          <li className="list-content">{"Is the cost of the 3rd party SMS OTP sending service too high? Is an alternative method needed?"}</li>
          </ul>
          <h3 className="case-study-heading">{"Find the answer to the above question"}</h3>
          <p className="section-content">{"Is the number of users re-logging in the cause of this unusually high login status?"}</p>
          <p className="section-content">{"→ After calculating the total number of users who sent SMS OTP, we found that about 89.8% were new subscribers and 13.2% were subscribers who had accounts and logged in again. Based on the above data, it can be concluded that the number of newly registered subscribers accounts for the majority and this group of subscribers needs to be addressed first."}</p>
          <p className="section-content">{"Does the unusual amount of users logging in/registering have anything to do with being infiltrated by bad actors from outside?"}</p>
          <p className="section-content">{"→  To verify whether we are being intentionally infiltrated by bad external actors, I need to dig deeper into the subscribers who have received OTP, as well as the number of times each subscriber has received OTP.Result: we are being infiltrated by bad external actors who require us to send OTP codes continuously during the month, with some subscribers we have to send more than 100 OTP codes/month. This is really a big problem"}</p>
          <p className="section-content">{"Is the cost of the 3rd party OTP SMS sending service too high? Is an alternative method needed?"}</p>
          <p className="section-content">{"→ We have also considered finding another OTP sending service at a lower cost, this is also a possible direction. But it is also necessary to test and verify so as not to affect the user experience."}</p>
          <h3 className="case-study-heading">{"Based on the data, make a decision"}</h3>
          <div className="content-grid">
          <article className="content-card case-study-card">
          <h3 className="case-study-heading">{"Decision 1"}</h3>
          <p className="section-content">{"The results after changing the user flow were not positive, we were forced to find a new direction to reduce costs and based on the data obtained in the previous changes I can make hypotheses as well as some questions."}</p>
          <p className="section-content">{"Some potential risks that may occur:"}</p>
          <p className="section-content">{"→ However, I must still be cautious about whether switching between applications to receive OTP codes will affect the user experience."}</p>
          <p className="section-content">{"→ If the Zalo application cannot be used, alternative options need to be considered."}</p>
          </article>
          <article className="content-card case-study-card">
          <h3 className="case-study-heading">{"Decision 2"}</h3>
          <p className="section-content">{"Regarding the issue of intrusions by malicious actors, I cannot determine which subscriptions are real and which are fake. Therefore, I have reviewed our system to check for any vulnerabilities and discovered that we are quite lax in our login process, with no regulations in place. I believe I need to establish some rules for this. The regulations are as follows:"}</p>
          <p className="section-content">{"→ Limit the number of OTP requests per phone number (Maximum of 5 OTPs per day, and there will be a waiting period before the phone number can request another OTP)."}</p>
          <p className="section-content">{"→ Limit the number of OTP requests per DeviceID (Maximum number of OTPs per device, and there will be a waiting period before the device can request another OTP)."}</p>
          <p className="section-content">{"→ Limit the number of OTP requests per IP address (Maximum of 7 OTPs per IP address, and we will ban any phone number that requests more than 7 OTPs within a month)."}</p>
          <p className="section-content">{"Some possible risks:"}</p>
          <p className="section-content">{"→ A potential risk is that some legitimate users may still use incognito mode to shop on our website and use it to make repeated purchases."}</p>
          </article>
          </div>
        </div>
      </section>
      <section className="project-section case-study-section" aria-labelledby="otp-section-4" data-reveal-group>
        <h2 className="section-title" id="otp-section-4" data-reveal="up">{"User Flow"}</h2>
        <div className="case-study-body">
          <p className="section-content">{"Simple user flow describes the task of the user logging in/registering with a phone number to the task of selecting an expression to receive a code via SMS or Zalo"}</p>
          <img src={artwork3} alt={`${caseStudyTitle} — user flow`} loading="lazy" decoding="async" />
        </div>
      </section>
      <section className="project-section case-study-section" aria-labelledby="otp-section-5" data-reveal-group>
        <h2 className="section-title" id="otp-section-5" data-reveal="up">{"Monitor metrics after feature release"}</h2>
        <div className="case-study-body">
          <h3 className="case-study-heading">{"Tracking data from March 2024 - May 2024"}</h3>
          <ul className="content-list">
          <li className="list-content">{"After releasing the feature, we obtained quite surprising results: over 70% of users switched to using Zalo to receive OTP codes, and this did not affect the user experience as negatively as I had anticipated."}</li>
          <li className="list-content">{"The cost for sending OTPs for login/registration decreased by more than 60% in March and April."}</li>
          <li className="list-content">{"The number of subscribers receiving OTPs more than 40 times a month also significantly decreased: currently, each subscriber only requests OTPs about 4-5 times a month."}</li>
          </ul>
        </div>
      </section>
    </CaseStudy>
  );
}

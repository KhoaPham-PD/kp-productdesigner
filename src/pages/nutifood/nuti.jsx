import { projectThumbnails } from "../../data/project-thumbnails";
import "../project-columns.css";
import ProjectLayout from "../../components/project/ProjectLayout";
import { useRef } from "react";
import useProjectReveal from "../../hooks/useProjectReveal";
import { useNavigate } from "react-router-dom";
import "./nuti.css";
import "../project-layout.css";
import VisualDesignGallery from "./VisualDesignGallery";
import projectUserflow from'../../assets/images/nutifood/user-flow.png';
import projectTypo from'../../assets/images/nutifood/typo.png'; 
import projectMockup from'../../assets/images/nutifood/mockup-hand-holding.png'; 

export default function Nuti() {
  const navigate = useNavigate();
  const pageRef = useRef(null);
  useProjectReveal(pageRef, { scroller: "page", resetScroll: true });

  const summary = (
    <>
      <section className="project-hero">
        <h1 className="project-heading" data-reveal="intro">Nutrition House VR 360</h1>
        <div className="project-meta" data-reveal="intro">
          <span className="project-tag">UX/UI Designer</span>
        </div>
      </section>

      <section className="hero-image-section" data-reveal="intro">
          <div className="section-image">
            <img src={projectThumbnails["/nuti"]} alt="Project visual" />
          </div>           
      </section>
    </>
  );

  return (
    <ProjectLayout pageRef={pageRef} project="nutifood" summary={summary}>
      {/* Các section nội dung */}
      <section className="content-section content-section-margin" data-reveal-group>
          <h2 className="section-title" data-reveal="up">About Project</h2>
          <div className="content-wrapper" data-reveal="up">                
            <p className="section-content">Nutrition House Store is a VR360-powered online shopping experience designed to bring the feeling of visiting a physical store into a digital environment. </p>
            <p className="section-content">Instead of presenting products through a conventional catalog, the experience recreates a virtual retail space where users can freely explore, discover products, and navigate the store on both desktop and mobile. This vision guided every design decision throughout the project.</p>
          </div>
        </section>

      <section className="section-image" data-reveal="up">
        <div className="mockup-fade-container">
          <img src={projectMockup} alt="Mockup"/>
        </div>
      </section>
      <section className="content-section" data-reveal-group>
        <h2 className="section-title" data-reveal="up">Project Goal</h2>
        <div className="content-wrapper" data-reveal="up">        
          <p className="section-content">The goal was not simply to build an e-commerce website, but to create a shopping experience that feels intuitive and engaging.</p>
          <p className="section-content">To achieve that, the design focused on four key directions:</p>
          </div>
      </section>

      <section className="content-grid" data-reveal-group>
            <div className="content-card card-1" data-reveal="up">
                    <h4>Immersive Shopping Experience</h4>
                    <p className="card-content">Create an immersive VR (360) shopping experience where users can explore and purchase Nutifood products in a virtual store that closely replicates a real shopping environment</p> 
            </div>
            <div className="content-card card-1" data-reveal="up">
                    <h4>Cross-Platform Availability</h4>
                    <p className="card-content">Ensure the VR360 store is accessible on both desktop and mobile devices, providing a seamless experience across platforms</p> 
            </div>
            <div className="content-card card-1" data-reveal="up">
                    <h4>Authentic Product Presentation</h4>
                    <p className="card-content">Showcase products in realistic 360° views, allowing users to inspect details and make purchasing decisions with greater confidence</p> 
            </div>
            <div className="content-card card-1" data-reveal="up">
                    <h4>Improve Customer Engagement</h4>
                    <p className="card-content">Deliver an interactive shopping experience that increases user engagement, satisfaction, and customer retention</p> 
            </div>
      </section>            

      <section className="content-section" data-reveal-group>
        <h2 className="section-title" data-reveal="up">Timeline</h2>
        <div className="content-wrapper" data-reveal="up">
            <p className="section-content">The project was completed over the course of one month, covering experience design, interface design, prototyping, and deployment.</p>
            <p className="section-content">Breaking the work into clear phases helped maintain a structured workflow while ensuring design decisions remained consistent throughout the project.</p>                  
        </div> 
      </section>

      <section className="timeline-content-grid" data-reveal-group>
            <div className="content-card card-1" data-reveal="up">
                    <h4>Discovery (1 Week)</h4>
                    <ul className="content-list">
                        <li className="list-content">Project approval</li>
                        <li className="list-content">UX research</li>
                        <li className="list-content">User persona</li>
                        <li className="list-content">User flow chart</li>
                    </ul>                      
            </div>
            <div className="content-card card-1" data-reveal="up">
                    <h4>Design (1 Week)</h4>
                    <ul className="content-list">
                        <li className="list-content">Moodboards</li>
                        <li className="list-content">Wireframe</li>
                        <li className="list-content">Prototype</li>
                        <li className="list-content">Visual Design</li>
                    </ul>                      
            </div>
            <div className="content-card card-1" data-reveal="up">
                    <h4>Development (2 Weeks)</h4>
                    <ul className="content-list">
                        <li className="list-content">Web development</li>
                        <li className="list-content">Responsive design</li>
                        <li className="list-content">Testing and bug fixing</li>
                        <li className="list-content">Launch</li>
                    </ul>                      
            </div>
      </section>        

      <section className="content-section" data-reveal-group>
        <h2 className="section-title" data-reveal="up">User Flow</h2>
        <div className="content-wrapper" data-reveal="up">
            <p className="section-content">Before designing the interface, I mapped the user flow to understand how people would navigate the virtual shopping experience.</p>
            <p className="section-content">This flow became the foundation for structuring information and creating a seamless journey across the product.</p>          
        </div>
      </section>

      <section className="section-image" data-reveal="up">
               <img src={projectUserflow} alt="User flow" />
      </section>   

      <section className="content-section content-section-margin" data-reveal-group>
        <h2 className="section-title section-title-typo" data-reveal="up">Typography & Colors</h2>
      </section>

      <section className="section-image-typo" data-reveal="up">
               <img src={projectTypo} alt="Typography" />
      </section>   

        <div className="content-wrapper">
          <div className="typo-colors-container" data-reveal-group>

            {/* Thông tin Font chữ */}
            <div className="font-info-block" data-reveal="up">
              <h4 className="font-name">Nunito</h4>
              <p className="font-weights">Regular, Medium, Semibold, Bold</p>
            </div>

            {/* Bảng màu (Color Palette Grid) */}
            <div className="color-palette-grid" data-reveal="up">
              <div className="color-card dartmount-green">
                <span className="color-name">Dartmount Green</span>
                <span className="color-hex">#006E43</span>
              </div>
              <div className="color-card picton-blue">
                <span className="color-name">Picton Blue</span>
                <span className="color-hex">#00AEEF</span>
              </div>
              <div className="color-card jonquil">
                <span className="color-name">Jonquil</span>
                <span className="color-hex">#FFCD00</span>
              </div>
              <div className="color-card raisin-black">
                <span className="color-name">Raisin Black</span>
                <span className="color-hex">#231F20</span>
              </div>
            </div>
          </div>
        </div>

      <section className="content-section " data-reveal-group>
        <h2 className="section-title" data-reveal="up">Visual Design </h2>
        <div className="content-wrapper" data-reveal="up">           
            <p className="section-content">This stage translated the experience strategy into a complete visual interface. The final design emphasizes clarity while exploring the virtual store, maintaining a consistent experience across both desktop and mobile web.</p>
        </div>
      </section>

      <div className="project-gallery" data-reveal="fade">
        <VisualDesignGallery />
      </div>  

      <div 
        className="next-project-section" data-reveal="fade" 
        onClick={() => navigate("/pepsi")}
      >
        <div className="next-project-info">
          <h3 className="next-project-label">Up next</h3>
          <h2 className="next-project-title">Pepsi Karaoke Challenge</h2>
          <span className="next-project-description">Driving user engagement through an interactive karaoke and rewards experience.</span>
        </div>
        <div className="next-project-arrow">
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            fill="none" 
            viewBox="0 0 24 24" 
            strokeWidth="1.5" 
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
          </svg>
        </div>
      </div>
    </ProjectLayout>
  );
}

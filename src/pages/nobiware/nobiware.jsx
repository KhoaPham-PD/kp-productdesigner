import { projectThumbnails } from "../../data/project-thumbnails";
import "../project-columns.css";
import ProjectLayout from "../../components/project/ProjectLayout";
import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "./nobiware.css";
import projectUserflow from'../../assets/images/nutifood/user-flow.png';
import projectTypo from'../../assets/images/nutifood/typo.png'; 
import projectVisual from'../../assets/images/nutifood/visual-design.png'; 
import projectMockup from'../../assets/images/nutifood/mockup-hand-holding.png'; 

export default function Nobiware() {
  const navigate = useNavigate();
  const pageRef = useRef(null);

  useEffect(() => {
    // Đảm bảo đưa màn hình về đầu khi vừa vào trang
    window.scrollTo(0, 0);
  }, []);

  const summary = (
    <>
      <section className="project-hero">
        <h1 className="project-heading">Nobiware</h1>
        <span className="project-tag">Product Designer</span>
      </section>

      <section className="hero-image-section">
          <div className="section-image">
            <img src={projectThumbnails["/nobiware"]} alt="Project visual" />
          </div>           
      </section>
    </>
  );

  return (
    <ProjectLayout pageRef={pageRef} project="nobiware" layout={null} summary={summary}>
      {/* Các section nội dung */}
      <section className="content-section content-section-margin">
          <h2 className="section-title">About Project</h2>
          <div className="content-wrapper">                
            <p className="section-content">Nutrition House Store is a VR360-powered online shopping experience designed to bring the feeling of visiting a physical store into a digital environment. </p>
            <p className="section-content">Instead of presenting products through a conventional catalog, the experience recreates a virtual retail space where users can freely explore, discover products, and navigate the store on both desktop and mobile. This vision guided every design decision throughout the project.</p>
          </div>
        </section>

      <section className="section-image">
        <div className="mockup-fade-container">
          <img src={projectMockup} alt="Mockup"/>
        </div>
      </section>
      <section className="content-section">
        <h2 className="section-title">Project Goal</h2>
        <div className="content-wrapper">        
          <p className="section-content">The goal was not simply to build an e-commerce website, but to create a shopping experience that feels intuitive and engaging.</p>
          <p className="section-content">To achieve that, the design focused on four key directions:</p>
          </div>
      </section>

      <section className="content-grid">
            <div className="content-card card-1">
                    <h4>Immersive Shopping Experience</h4>
                    <p className="card-content">Create an immersive VR (360) shopping experience where users can explore and purchase Nutifood products in a virtual store that closely replicates a real shopping environment</p> 
            </div>
            <div className="content-card card-1">
                    <h4>Cross-Platform Availability</h4>
                    <p className="card-content">Ensure the VR360 store is accessible on both desktop and mobile devices, providing a seamless experience across platforms</p> 
            </div>
            <div className="content-card card-1">
                    <h4>Authentic Product Presentation</h4>
                    <p className="card-content">Showcase products in realistic 360° views, allowing users to inspect details and make purchasing decisions with greater confidence</p> 
            </div>
            <div className="content-card card-1">
                    <h4>Improve Customer Engagement</h4>
                    <p className="card-content">Deliver an interactive shopping experience that increases user engagement, satisfaction, and customer retention</p> 
            </div>
      </section>            

      <section className="content-section">
        <h2 className="section-title">Timeline</h2>
        <div className="content-wrapper">
            <p className="section-content">The project was completed over the course of one month, covering experience design, interface design, prototyping, and deployment.</p>
            <p className="section-content">Breaking the work into clear phases helped maintain a structured workflow while ensuring design decisions remained consistent throughout the project.</p>                  
        </div> 
      </section>

      <section className="timeline-content-grid">
            <div className="content-card card-1">
                    <h4>Discovery</h4>
                    <p className="estimate-content">1 Week</p> 
                    <ul className="content-list">
                        <li className="list-content">Project approval</li>
                        <li className="list-content">UX research</li>
                        <li className="list-content">User persona</li>
                        <li className="list-content">User flow chart</li>
                    </ul>                      
            </div>
            <div className="content-card card-1">
                    <h4>Design</h4>
                    <p className="estimate-content">1 Week</p> 
                    <ul className="content-list">
                        <li className="list-content">Moodboards</li>
                        <li className="list-content">Wireframe</li>
                        <li className="list-content">Prototype</li>
                        <li className="list-content">Visual Design</li>
                    </ul>                      
            </div>
            <div className="content-card card-1">
                    <h4>Development</h4>
                    <p className="estimate-content">2 Weeks</p> 
                    <ul className="content-list">
                        <li className="list-content">Web development</li>
                        <li className="list-content">Responsive design</li>
                        <li className="list-content">Testing and bug fixing</li>
                        <li className="list-content">Launch</li>
                    </ul>                      
            </div>
      </section>        

      <section className="content-section">
        <h2 className="section-title">User Flow</h2>
        <div className="content-wrapper">
            <p className="section-content">Before designing the interface, I mapped the user flow to understand how people would navigate the virtual shopping experience.</p>
            <p className="section-content">This flow became the foundation for structuring information and creating a seamless journey across the product.</p>          
        </div>
      </section>

      <section className="section-image">
               <img src={projectUserflow} alt="User flow" />
      </section>   

      <section className="content-section content-section-margin">
        <h2 className="section-title section-title-typo">Typography & Colors</h2>
      </section>

      <section className="section-image-typo">
               <img src={projectTypo} alt="Typography" />
      </section>   

        <div className="content-wrapper">
          <div className="typo-colors-container">

            {/* Thông tin Font chữ */}
            <div className="font-info-block">
              <h4 className="font-name">Nunito</h4>
              <p className="font-weights">Regular, Medium, Semibold, Bold</p>
            </div>

            {/* Bảng màu (Color Palette Grid) */}
            <div className="color-palette-grid">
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

      <section className="content-section ">
        <h2 className="section-title">Visual Design </h2>
        <div className="content-wrapper">           
            <p className="section-content">This stage translated the experience strategy into a complete visual interface. The final design emphasizes clarity while exploring the virtual store, maintaining a consistent experience across both desktop and mobile web.</p>
        </div>
      </section>

      <section className="section-image-typo">
               <img src={projectVisual} alt="Visual" />
      </section>  

      {/* Section điều hướng dự án tiếp theo */}
      <div 
        className="next-project-section" 
        onClick={() => navigate("/du-an-tiep-theo")}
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

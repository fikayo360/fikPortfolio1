import Carousel from "../carousel/carousel"
import './projects.css'
import projectImages from "../../images"
import { Link } from "react-router-dom"

const Projects = () => {
    return (
        <section id="projects">
            <div id="projectsWrap">
                <h1>My Projects</h1>
                <div className='project'>
                    <div className='projectUp'>
                        <h1>Photo studio website</h1>
                        <div><a href="https://luxphoton.netlify.app/">Link</a><img /></div>
                   </div>
                   <div className="projectDown">
                        <div className="pdWrap">
                            <div className="pdWrapLeft">
                                <h1>#Photo website #ui/ux #webDesign</h1>
                                <p className="fs-400">
                                Description: Designed and implemented a Photography website for a photography studio in Lagos state, Nigeria.
                                </p>
                            </div>
                            <Carousel images={projectImages[0].images}/>
                        </div>
                   </div>
                </div>

                <div className='project'>
                    <div className='projectUp'>
                        <h1>Student Portfolio website</h1>   
                   </div>
                   <div className="projectDown">
                        <div className="pdWrap">
                            <div className="pdWrapLeft">
                                <h1>#Photo website #ui/ux #webDesign</h1>
                                <p className="fs-400">
                               Description: Designed and implemented a student portfolio website for a student based in lagos state, Nigeri
                                </p>
                               
                            </div>
                            <Carousel images={projectImages[1].images} />
                        </div>
                   </div>
                </div>

                  <div className='project'>
                    <div className='projectUp'>
                        <h1>Architect Portfolio website</h1>   
                   </div>
                   <div className="projectDown">
                        <div className="pdWrap">
                            <div className="pdWrapLeft">
                                <h1>#Photo website #ui/ux #webDesign</h1>
                                <p className="fs-400">
                               Description: Designed and implemented a portfolio website for a freelance architect based in Nigeria.
                                </p>
                               
                            </div>
                            <Carousel images={projectImages[2].images} />
                        </div>
                   </div>
                </div>

                

            </div>
        </section>
    )
}

export default Projects
import {Navbar, Nav, Container} from "react-bootstrap";
import { useState } from "react";
import img1 from "./assets/category-thumb-3.jpg";
import img2 from "./assets/photo_2026-11-25_16-08-40.jpg";
import img3 from "./assets/photo_2026-12-07_15-11-23.jpg";
import Welcome from "./Welcome"


function Home(){
    const images =[
        {
            id : 1 ,
            src : img1 ,
        },
        {
            id : 2 ,
            src : img2 ,
        },
        {
            id : 3 ,
            src : img3 ,
        },
    ]

    const[islight, setIslight] = useState(false);
    const[indexImg, setIndeximg] = useState(1);
        

    function ChangeColor(e){
        document.querySelectorAll(".bg-change").forEach(element => {
            element.style.backgroundColor = e.target.value
        });
        document.querySelectorAll(".color-change").forEach(element => {
            element.style.borderColor = e.target.value
        });
    }

    function darkMode(e){
        setIslight((prev) => !prev)
    }

    function NextImage(e){
        setIndeximg((prev)=> (prev === images.length - 1 ? 0 : prev + 1))
    }

    function PrevImage(e){
        setIndeximg((prev)=> (prev === 0 ? images.length-1 : prev - 1))
    }


    const[showWelcome, setShowWelocme] = useState(true);


    return(
        <Container fluid className="text-white" style={{ background:`linear-gradient(rgba(0,0,0,${islight? 0 : 0.5}),rgba(0,0,0,${islight? 0 : 0.5})),url(${images[indexImg].src})`,backgroundPosition:"center", backgroundSize:"cover", backgroundRepeat:"no-repeat", padding:"1rem" }} >
            <Navbar expand="lg" className="bg-navbar">
                <Container>
                    <Navbar.Brand className="d-flex align-items-center gap-2">
                        <h6 className="bg-change text-white" style={{background:"#c8a2c8",padding:"4px",borderRadius:"8px"}}>SA</h6>
                        <h6 className="text-white">SARA ALKONTAR</h6>
                    </Navbar.Brand>
                    <Navbar.Toggle aria-controls="basic-navbar-nav"/>
                    <Navbar.Collapse id="basic-navbar-nav" className=" justify-content-end">
                        <div className="text-center">
                            <Nav className="mt-3">
                            <Nav.Link className="fw-bold text-white">Home</Nav.Link>
                            <Nav.Link 
                            onClick={() => setShowWelocme(false)}
                            className="fw-bold text-white">Play</Nav.Link>
                            <Nav.Link className="fw-bold text-white">Leadcrboard</Nav.Link>
                            <Nav.Link onClick={darkMode} className="fw-bold text-white">{islight? "Dark" : "Light"}</Nav.Link>
                            <label htmlFor="">
                              <input onChange={ChangeColor} type="color" />     
                            </label> 
                        </Nav>
                        </div>
                        
                    </Navbar.Collapse>
                </Container>
            </Navbar>
            <Container style={{height:"100vh"}}>
                {showWelcome ? 
                <Welcome NextImage={NextImage} 
                PrevImage={PrevImage}
                islight={islight}
                darkMode={darkMode}                
                /> : <Game/>}

                
            </Container>
        </Container>
    )

}

export default Home;
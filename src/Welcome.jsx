import { useState } from "react";
import {Row, Col} from "react-bootstrap";
import { Next } from "react-bootstrap/esm/PageItem";
import {FaArrowLeft, FaArrowRight} from "react-icons/fa";


function Welcome({NextImage , PrevImage, islight, darkMode}){

    const[userInfo, setUserInfo] = useState({
        name : "Sara",
        defficulty : "normal",
        time : 10
    });

     const[userSave, setUserSave] = useState({
        name : "Sara",
        defficulty : "normal",
        time : 10
    });

    function SaveInfo(){
        setUserSave({...userInfo})
    }
   

    return(
        <Row className="mt-5">
            <Col md={6}>
             <div className="color-change" style={{height:"300px",border:"1.5px solid #c8a2c8" ,borderRadius:"15px", padding:"1rem"}}>
                <h5>Welcome</h5>
                <hr  style={{color:"#c8a2c8"}}/>
                <h4>Hello, {userSave.name}👋</h4>
                <p>Difficully {userSave.defficulty} . Focus Gool : {userSave.time} min</p>
                <p>Stay sharp. Keep practicing. __Unknown</p>
                    <button
                    onClick={PrevImage}
                    className="me-4 bg-change 
                    border-0 rounded-2 p-1 text-white"
                    style={{backgroundColor:"#c8a2c8"}}><FaArrowLeft/> Background</button>
                    <button
                    onClick={NextImage}
                    className="bg-change border-0 rounded-2 p-1 text-white" style={{backgroundColor:"#c8a2c8"}}>Background <FaArrowRight/></button>
             </div>
            </Col>

            <Col md={6} >
             <div className="color-change mt-4 mt-md-0" style={{height:"300px",border:"1.5px solid #c8a2c8" ,borderRadius:"15px", padding:"1rem"}}>
                <h5>Profile & Settings</h5>
                <hr  style={{color:"#c8a2c8"}}/>
                <div className="row">
                    <div className="col-6 d-flex flex-column gap-2">
                        <label htmlFor="">Name</label>
                        <input value={userInfo.name} 
                        onChange={(e) => setUserInfo({...userInfo , name : e.target.value})} 
                        style={{padding:"0.3rem",backgroundColor: islight ? "white" : "black", color:islight ? "black": "white" , border:"none", borderRadius:"10px"}} type="text" />
                    </div>

                    <div className="col-6 d-flex flex-column gap-2">
                        <label htmlFor="">Defficulty</label>
                        <select value={userInfo.defficulty} 
                        onChange={(e) => setUserInfo({...userInfo , defficulty : e.target.value})} 
                        style={{padding:"0.3rem",backgroundColor: islight ? "white" : "black", color:islight ? "black": "white" , border:"none", borderRadius:"10px"}}>
                            <option value="easy">easy</option>
                            <option value="normal">normal</option>
                            <option value="hard">hard</option>
                        </select>
                    </div>

                    <div className="col-6 d-flex flex-column gap-2">
                        <label htmlFor="">time</label>
                        <input value={userInfo.time} 
                        onChange={(e) => setUserInfo({...userInfo , time : e.target.value})} 
                        style={{padding:"0.3rem",backgroundColor: islight ? "white" : "black", color:islight ? "black": "white" , border:"none", borderRadius:"10px"}} type="number" />
                    </div>
                </div>
                <button
                    onClick={SaveInfo}
                    className="mt-4 bg-change 
                    border-0 rounded-2 py-1 px-2 text-white"
                    style={{backgroundColor:"#c8a2c8"}}
                >Save</button>
             </div>            
            </Col>
        </Row>
    )
}

export default Welcome;
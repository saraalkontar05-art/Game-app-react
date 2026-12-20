import { Navbar, Nav, Container } from "react-bootstrap";
import { useState } from "react";
import img1 from "./assets/photo_2026-12-20_22-13-27.jpg";
import img2 from "./assets/photo_2026-12-20_22-32-25.jpg";
import img3 from "./assets/photo_2026-12-20_22-32-44.jpg";
import Welcome from "./Welcome";
import Game from "./Game";
import LeaderBoard from "./LeaderBoard";

function Home() {
  const images = [
    {
      id: 1,
      src: img1,
    },
    {
      id: 2,
      src: img2,
    },
    {
      id: 3,
      src: img3,
    },
  ];

  const [islight, setIslight] = useState(true);
  const [indexImg, setIndeximg] = useState(1);

  // دالة تغيير اللون
  function ChangeColor(e) {
    setThemeColor(e.target.value);
  }

  // حالة لتخزين اللون
  const[themeColor, setThemeColor] = useState("#c8a2c8");


  function darkMode(e) {
    setIslight((prev) => !prev);
  }

  function NextImage(e) {
    setIndeximg((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  }

  function PrevImage(e) {
    setIndeximg((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  }

  // حالة تخزين بيانات اللاعب الافتراضية
  const [userInfo, setUserInfo] = useState({
    name: "Sara",
    defficulty: "normal",
    time: 10,
  });

  // حالة لتخزين معلومات اللاعب يلي انحفظو
  const [userSave, setUserSave] = useState({
    name: "Sara",
    defficulty: "normal",
    time: 10,
  });

  // حالة لتخزين أي مكون يظهر
  const [showComponent, setShowComponent] = useState("welcome");

  // حالة لتخزين نحاح أو خسارة اللاعب
  const [isWin, setIsWin] = useState(false);

  // حالة لتخزين الوقت المتبقي
  const[timeLeft, setTimeLeft] = useState(0);

  // حالة لتخزين عدد الجلسات
  const[overallScore, setOverallScore] = useState(0);

  return (
    <Container
      fluid
      className="text-white"
      style={{
        background: `linear-gradient(rgba(0,0,0,${islight ? 0.1 : 0.5}),rgba(0,0,0,${islight ? 0 : 0.5})),url(${images[indexImg].src})`,
        backgroundPosition: "top center",
        backgroundSize: "cover",
        backgroundRepeat:"repeat-y",
        padding: "1rem",
        minHeight:"100vh"    
      }}
    >
      <Navbar expand="lg" className="bg-navbar">
        <Container>
          <Navbar.Brand className="d-flex align-items-center gap-2">
            <h6
              className="bg-change text-white"
              style={{
                background: themeColor,
                padding: "4px",
                borderRadius: "8px",
              }}
            >
              SA
            </h6>
            <h6 className="text-white">SARA ALKONTAR</h6>
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse
            id="basic-navbar-nav"
            className=" justify-content-end"
          >
            <div className="text-center">
              <Nav className="mt-3">
                <Nav.Link
                  className="fw-bold text-white"
                  onClick={() => setShowComponent("welcome")}
                >
                  Home
                </Nav.Link>
                <Nav.Link
                  onClick={() => setShowComponent("game")}
                  className="fw-bold text-white"
                >
                  Play
                </Nav.Link>
                <Nav.Link
                  className="fw-bold text-white"
                  onClick={() => setShowComponent("LeaderBoard")}
                >
                  Leadcrboard
                </Nav.Link>
                <Nav.Link onClick={darkMode} className="fw-bold text-white">
                  {islight ? "Dark" : "Light"}
                </Nav.Link>
                <label htmlFor="">
                  <input onChange={ChangeColor} type="color" />
                </label>
              </Nav>
            </div>
          </Navbar.Collapse>
        </Container>
      </Navbar>
      <Container>
        {showComponent === "welcome" ? (
          <Welcome
            NextImage={NextImage}
            PrevImage={PrevImage}
            islight={islight}
            darkMode={darkMode}
            userInfo={userInfo}
            setUserInfo={setUserInfo}
            userSave={userSave}
            setUserSave={setUserSave}
            setThemeColor={setThemeColor}
            themeColor={themeColor}
          />
        ) : showComponent === "game" ? (
          <Game
            darkMode={darkMode}
            userInfo={userInfo}
            setUserInfo={setUserInfo}
            userSave={userSave}
            setUserSave={setUserSave}
            showComponent={showComponent}
            setShowComponent={setShowComponent}
            isWin={isWin}
            setIsWin={setIsWin}
            timeLeft={timeLeft}
            setTimeLeft={setTimeLeft} 
            setThemeColor={setThemeColor}
            themeColor={themeColor}  
            overallScore={overallScore}
            setOverallScore={setOverallScore}
          />
        ) : (
          <LeaderBoard
            isWin={isWin}
            setIsWin={setIsWin}
            showComponent={showComponent}
            setShowComponent={setShowComponent}
            userSave={userSave}
            setUserSave={setUserSave}
            timeLeft={timeLeft}
            setTimeLeft={setTimeLeft}
            setThemeColor={setThemeColor}
            themeColor={themeColor}
            overallScore={overallScore}
            setOverallScore={setOverallScore}
          />
        )}
      </Container>
    </Container>
  );
}

export default Home;

import { Container, Row, Col } from "react-bootstrap";

function LeaderBoard({ isWin, setIsWin, showComponent, setShowComponent,
     userSave, setUserSave, timeLeft, setTimeLeft,
     themeColor, setThemeColor, overallScore ,setOverallScore
    }) {
  return (
    <Container>
      <Row>
        <Col md={6}>
          <div
            className="mt-4 bg-navbar"
            style={{
              border: "1.5px solid #c8a2c8",
              borderRadius: "15px",
              padding: "1rem",
              height:"210px",
              borderColor: themeColor
            }}
          >
            <h4>Overall Score</h4>
            <hr style={{ color: themeColor }} />
            <p>{overallScore}</p>
            <button
              className="mt border-0 rounded-2 py-1 px-2 text-white"
              style={{ backgroundColor: themeColor }}
              onClick={() => setShowComponent("game")}
            >
              Try Again
            </button>
          </div>
        </Col>
        <Col md={6} >
          <div
            className="mt-4 bg-navbar"
            style={{
              border: "1.5px solid #c8a2c8",
              borderRadius: "15px",
              padding: "1rem",
              height:"210px",
              borderColor: themeColor
            }}
          >
            <h4>Recent Sessions</h4>
            <div
              className="mt-3 mt-md-4 d-md-flex justify-content-md-between px-3 py-md-3 py-1 px-md-1"
              style={{
                border: "1.5px solid #c8a2c8",
                borderRadius: "15px",
                borderColor: themeColor
              }}
            >
                <p>Player : {userSave.name} {isWin ? "😎💪🏼" : "☹"} </p>
                <p>{new Date().toLocaleString()}</p>
                <p> Time Left : {timeLeft} </p>
            </div>
          </div>
        </Col>
      </Row>
      <Row>
        
      </Row>
    </Container>
  );
}

export default LeaderBoard;

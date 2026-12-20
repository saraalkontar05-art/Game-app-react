import { Container, Row, Col } from "react-bootstrap";
import { useState, useEffect } from "react";

function Game({
  userSave,
  setUserSave,
  showComponent,
  setShowComponent,
  isWin,
  setIsWin,
  timeLeft,
  setTimeLeft,
  themeColor,
  setThemeColor,
  overallScore,
  setOverallScore,
}) {
  const [time, setTime] = useState(
    userSave.defficulty === "hard"
      ? 45
      : userSave.defficulty === "normal"
        ? 59
        : 75,
  );

  // حالة لتخزين عدد المربعات حسب الصعوبة
  const [numBox, setNumBox] = useState(
    userSave.defficulty === "hard"
      ? 8
      : userSave.defficulty === "normal"
        ? 6
        : 4,
  );

  //
  const [mistakes, setMistakes] = useState(0);
  const [score, setScore] = useState(0);

  // التوقيت حسب الصعوبة
  useEffect(() => {
    const timerInterval = setInterval(() => {
      setTime((prev) =>
        prev === 0
          ? (clearInterval(timerInterval),
            setTimeLeft(timer()),
            Resulte(),
            setOverallScore((prev) => prev + 1),
            0)
          : prev - 1,
      );
    }, 1000);

    return () => clearInterval(timerInterval);
  }, [score, mistakes]);

  // شكل التوقيت
  function timer() {
    const min = Math.floor(time / 60);
    const sec = time % 60;

    return `${min < 10 ? "0" + min : min} : ${sec < 10 ? "0" + sec : sec}`;
  }
  // دالة لإعادة ضبط الوقت
  function ResetTime() {
    setTime(
      userSave.defficulty === "hard"
        ? 45
        : userSave.defficulty === "normal"
          ? 59
          : 75,
    );
  }

  // محتوى مصفوفة اللعبة
  const arrayGame = ["🍬", "🍧", "🍨", "🍦", "🍩", "🧁", "🍭", "🍡"];

  // المصفوفة الجديدة بحسب الصعوبة
  const arrayBox = Array.from(
    { length: numBox },
    (_, index) => arrayGame[index],
  );

  // حالة لتخزين رقم المربع يلي رح نضوي
  const [activeBox, setActivBox] = useState(null);

  // خلط المصفوفة
  const shuffleArray = (arrayBox) => {
    return arrayBox
      .map((value) => ({ value, sort: Math.random() }))
      .sort((a, b) => a.sort - b.sort)
      .map(({ value }) => value);
  };

  const [numRandom, setNumRandom] = useState(() =>
    shuffleArray(Array.from({ length: numBox }, (_, index) => index)),
  );

  // مسؤال عن إضاءة المربعات
  useEffect(() => {
    numRandom.forEach((num, index) => {
      setTimeout(
        () => {
          setActivBox(num);
        },
        2000 + index * 1000,
      );

      setTimeout(
        () => {
          setActivBox(null);
          if (index === numRandom.length - 1) setPlayerGame(true);
        },
        2000 + index * 1000 + 500,
      );
    });
  }, [numRandom]);

  // دالة إعادة اللعبة
  function ResetGame() {
    setPlayerGame(false);
    setNumRandom(
      shuffleArray(Array.from({ length: numBox }, (_, index) => index)),
    );
    ResetTime();
  }

  // حالة دور اللاعب
  const [playerGame, setPlayerGame] = useState(false);

  // حالة لتخزين اختيارات اللاعب
  const [playerSequence, setPlayerSequence] = useState([]);

  // دالة النقر على المربع
  function ClickBox(index) {
    if (playerGame === false) return; 
    if(playerSequence.includes(index)) return;
    const newSequence = [...playerSequence, index];
    setPlayerSequence(newSequence);
    const isCorrect = newSequence.every(
      (value, index) => value === numRandom[index],
    );
    if (!isCorrect) {
      setPlayerGame(false);
      setPlayerSequence([]);
      ResetTime();
      setTimeLeft(timer());
      setOverallScore((prev) => prev + 1);
      setShowComponent("LeaderBoard");
      setIsWin(false);
      return;
    }

    if (newSequence.length === numRandom.length) {
      setPlayerGame(false);
      setIsWin(true);
      setTimeLeft(timer());
      setOverallScore((prev) => prev + 1);
      setShowComponent("LeaderBoard");
    }
  }

  // اللعبة الثانية

  // مصفوفة الخيارات
  const [arrayWordColor, setArrayWordColor] = useState(() =>
    shuffleArray(["Yellow", "Green", "Blue", "Red"]),
  );

  // مصفوفة لاختيار اول عنصر للمقارنة
  const [wordColor, setWordColor] = useState(() =>
    shuffleArray(["Yellow", "Green", "Blue", "Red"]),
  );
  // متغير لنعرض اول عنصر
  const WordShow = wordColor[0];

  // حاله لتخزين اختيارات اللاعب
  const [playerSequenceColor, setPlayerSequenceColor] = useState([]);
  

  //دالة الضغط على الالوان
  function ClickColor(value) {
    setWordColor(shuffleArray(["Yellow", "Green", "Blue", "Red"]));
    setArrayWordColor(shuffleArray(["Yellow", "Green", "Blue", "Red"]));
    const isCorrect = value === wordColor[1];
    if (!isCorrect) {
      setMistakes((prev) => prev + 1);
      setTimeLeft(timer());
      return;
    } else {
      setScore((prev) => prev + 1);
      setTimeLeft(timer());
    }
  }

  // دالة إعادة اللعبة
  function ResetGameColor() {
    setMistakes(0);
    setScore(0);
    setWordColor(shuffleArray(["Yellow", "Green", "Blue", "Red"]));
    setArrayWordColor(shuffleArray(["Yellow", "Green", "Blue", "Red"]));
    ResetTime();
  }

  // دالة النتيجة من اللعبة الثانية
  function Resulte() {
    if (score > mistakes) {
      setIsWin(true);
      setTimeLeft(timer());
    } else {
      setIsWin(false);
      setTimeLeft(timer());
    }
    setShowComponent("LeaderBoard");
  }

  return (
    <Container>
      <Row>
        <Col>
          <div
            className="mt-4 bg-navbar"
            style={{
              border: "1.5px solid #c8a2c8",
              borderRadius: "15px",
              padding: "1rem",
              borderColor: themeColor,
            }}
          >
            <h4>Playing as {userSave.name} .</h4>
            <hr style={{ color: themeColor }} />
            <div className="d-flex justify-content-between align-items-end">
              <h6>timer : {timer()} </h6>
              <span
                className="mt-4 border-0 rounded-2 py-1 px-2 text-white"
                style={{ backgroundColor: themeColor }}
              >
                {userSave.defficulty}
              </span>
            </div>
          </div>
        </Col>
      </Row>
      <Row>
        <Col>
          <div
            className="mt-5 bg-navbar"
            style={{
              border: "1.5px solid #c8a2c8",
              borderRadius: "15px",
              padding: "1rem",
              borderColor: themeColor,
            }}
          >
            <h4>⭐Color Memory Master .</h4>
            <hr style={{ color: themeColor }} />
            <p className="text-center">
              Watch the colors flash, then click them in the same order!
            </p>
            <div>
              <Row>
              {arrayBox.map((box, index) => (
                <Col xs={4} md={3}
                  className={
                    (index === activeBox ? "box active" : "box") +
                    (playerGame ? " can-click" : " cannot")
                  }
                  key={index}
                  onClick={() => ClickBox(index)}
                >
                  <div>{box}</div>
                  <div
                    className={
                      playerSequence.includes(index)
                        ? "chickBox checked"
                        : "chickBox"
                    }
                  ></div>
                </Col>
              ))}
              </Row>
            </div>
            <div className="d-flex justify-content-center gap-2">
              <button
                className="mt-4 border-0 rounded-2 py-1 px-2 text-white"
                style={{ backgroundColor: themeColor }}
                onClick={ResetGame}
              >
                Reset Game
              </button>
              {playerGame ? (
                ""
              ) : (
                <span
                  className="mt-4 border-0 rounded-2 py-1 px-2 text-secondary"
                  style={{ backgroundColor: "#f8f5f8" }}
                >
                  👀watch the sequence..
                </span>
              )}
            </div>
          </div>
        </Col>
      </Row>
      <Row>
        <Col>
          <div
            className="mt-5 bg-navbar"
            style={{
              border: "1.5px solid #c8a2c8",
              borderRadius: "15px",
              padding: "1rem",
              borderColor: themeColor,
            }}
          >
            <h4>Color Match</h4>
            <hr style={{ color: themeColor }} />
            <p className="text-center">
              Click the actual color of the word, not what it says.
            </p>
            <div>
              <p style={{ color: wordColor[1] }}>{WordShow}</p>
              {arrayWordColor.map((color, index) => (
                <button
                  key={index}
                  className="mt-2 me-2 rounded-2 py-1 px-2 "
                  style={{
                    border: "2px solid #c8a2c8",
                    borderColor: themeColor,
                  }}
                  onClick={() => ClickColor(color)}
                >
                  {color}
                </button>
              ))}
              <p className="mt-1">
                Score : {score} Mistakes : {mistakes}
              </p>
              <button
                className=" border-0 rounded-2 py-1 px-2 text-white"
                style={{ backgroundColor: themeColor }}
                onClick={ResetGameColor}
              >
                Reset
              </button>
            </div>
          </div>
        </Col>
      </Row>
      <button
        className="mt-4 me-3 py-1 px-2 text-muted"
        style={{ borderColor: themeColor, backgroundColor:"transparent", border:"2px solid #c8a2c8", borderRadius:"5px" }}
        onClick={Resulte}
      >
        LeaderBoard
      </button>
      <button
        className="mt-4 border-0 rounded-2 py-1 px-2 text-white"
        style={{ backgroundColor: themeColor }}
        onClick={Resulte}
      >
        Finish
      </button>
    </Container>
  );
}

export default Game;

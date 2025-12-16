import Sunny from "./sunny.png";
import Rainy from "./rainy.png";
import Cloudy from "./cloudy.png";
import { useState, useEffect } from "react";

function MoodWeatherWidget(props) {
  const [pic, setPic] = useState(Sunny);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (props.pic === "Sunny") {
      setPic(Sunny);
    } else if (props.pic === "Rainy") {
      setPic(Rainy);
    } else if (props.pic == "Cloudy") {
      setPic(Cloudy);
    }
  }, [props.pic]);

  const ClickHandle = () => {
    setCount(count + 1);
  };
  return (
    <div>
      <p>
        {props.pic}
        <button onClick={ClickHandle}>
          {count}
          <img src={pic} alt="" />
        </button>
      </p>
    </div>
  );
}

export default MoodWeatherWidget;

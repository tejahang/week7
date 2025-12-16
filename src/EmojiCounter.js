import Love from "./love.png";
import Happy from "./happy.png";
import Like from "./like.png";
import { useState, useEffect } from "react";

function EmojiCounter(props) {
  const [pic, setPic] = useState(Happy);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (props.pic === "Love") {
      setPic(Love);
    } else if (props.pic === "Like") {
      setPic(Like);
    } else if (props.pic === "Happy") {
      setPic(Happy);
    }
  }, [props.pic]);

  const ClickHandle = () => {
    setCount(count + 1);
  };
  return (
    <div>
      <p>
        {props.pic} <span></span>
        <button onClick={ClickHandle}>
          {count}
          <img src={pic} alt="" />
        </button>
      </p>
    </div>
  );
}

export default EmojiCounter;

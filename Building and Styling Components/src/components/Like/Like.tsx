import { ReactNode, useState } from "react";
import { BsHeartFill } from "react-icons/bs";
import { AiFillHeart, AiOutlineHeart   } from "react-icons/ai";

interface Props {
    onClick: () => void;
}


const Like = ({onClick}: Props) => {
    const [showLike, setShowLike] = useState(false)

    const toggle = () => {
      setShowLike(!showLike);
      onClick();
    }

    if (showLike) return <AiFillHeart size={20} color="#ff6b81" onClick={toggle}/>
      return <AiOutlineHeart size={20} onClick={toggle}/>
}

export default Like
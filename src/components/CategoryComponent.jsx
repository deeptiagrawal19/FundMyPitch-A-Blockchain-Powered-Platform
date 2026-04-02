import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
export default function CategoryComponent(props) {
  const navigate = useNavigate();
  const onClickFilter = (val) => {
    if (!props.isHome) {
      if (props.filter !== val) {
        props.changeCategory(val);
      } else {
        props.changeCategory(-1);
        document.getElementsByClassName("categoryItem")[val].blur();
      }
    } else {
      navigate("discover", {
        state: {
          selected: val,
        },
      });
    }
  };
  const setSelectedFocus = () => {
    props.filter !== -1 &&
      document.getElementsByClassName("categoryItem")[props.filter]?.focus();
  };
  useEffect(() => {
    setSelectedFocus();
  }, []);
  return (
    <div className="category">
      <div
        className="categoryItem"
        tabIndex="1"
        onClick={() => onClickFilter(0)}
      >
        {"Pre-Seed"}
      </div>
      <div
        className="categoryItem"
        tabIndex="1"
        onClick={() => onClickFilter(1)}
      >
       Early-Stage
      </div>
      <div
        className="categoryItem"
        tabIndex="1"
        onClick={() => onClickFilter(2)}
      >
        Growth-Stage
      </div>
      <div
        className="categoryItem"
        tabIndex="1"
        onClick={() => onClickFilter(3)}
      >
       Series A,B,C
      </div>
    </div>
  );
}

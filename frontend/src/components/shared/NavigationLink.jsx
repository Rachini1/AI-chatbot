import { Link } from "react-router-dom";

const NavigationLink = (props) => {
  return (
    <Link
      to={props.to}
      onClick={props.onClick}
      className="nav-link"
      style={{
        background: props.bg,
        color: props.textColor,
      }}
    >
      {props.text}
    </Link>
  );
};

export default NavigationLink;

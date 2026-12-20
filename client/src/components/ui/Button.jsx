import { buttonClasses } from "./buttonStyles";

// Renders an <a> when `href` is given, otherwise a <button>.
const Button = ({ variant = "solid", className = "", href, children, ...props }) => {
  const classes = buttonClasses(variant, className);

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
};

export default Button;

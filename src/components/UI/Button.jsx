export const Button = ({ type, onCLick, children, ...props }) => {
  return (
    <button type={type} onClick={onCLick} {...props}>
      {children}
    </button>
  );
};

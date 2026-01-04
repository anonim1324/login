export const Input = ({ type, onChange, placehlder, ...props }) => {
  return (
    <input
      type={type}
      onChange={onChange}
      placeholder={placehlder}
      {...props}
    />
  );
};

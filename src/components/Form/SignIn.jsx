import { useState } from "react";
import { Button } from "../UI/Button";
import { Input } from "../UI/Input ";

export const SignIn = () => {
  const [value, setValue] = useState("");
  const handleChange = (e) => {
    setValue(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Value :", value);
  };
  return (
    <form onSubmit={handleSubmit}>
      <Input type="email" placehlder="Enter email..." onChange={handleChange} />
      <Input
        type="password"
        placehlder="Enter password..."
        onChange={handleChange}
      />

      <Button children="Add" type="submit" />
    </form>
  );
};

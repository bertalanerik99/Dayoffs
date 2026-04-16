import Form from "../../ui/Form";
import styled from "styled-components";
import FormRowVertical from "../../ui/FormRowVertical";
import Input from "../../ui/Input";
import Button from "../../ui/Button";
import { useState } from "react";
import { login } from "../../services/apiAuth";
import { useLogin } from "./useLogin";
import { useRemainder } from "./useRemainder";
import Spinner from "../../ui/Spinner";
import { useNavigate } from "react-router";
const StyledButton = styled.button`
  color: blue;
  border: none;
  background: none;
  text-decoration: underline;
  &:hover {
    text-decoration: none;

    cursor: pointer;
  }
`;
function LoginForm() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login, isLoading } = useLogin();
  const { data, isLoading: isLoading2 } = useRemainder();
  if (isLoading2) {
    return <Spinner />;
  }
  function handleSubmit(e) {
    e.preventDefault();
    if (!email || !password) {
      return;
    }
    login({ email, password });
  }

  const found = data.find((item) => item.Email === email);

  return (
    <Form onSubmit={handleSubmit} type="login">
      <FormRowVertical label={"Username or E-mail address:"}>
        <Input
          type="email"
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={isLoading}
        />
      </FormRowVertical>
      <FormRowVertical label={"Password:"}>
        <Input
          type="password"
          id="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          disabled={isLoading}
          //   autoComplete="current-password"
          //   value={password}
          //   onChange={(e) => setPassword(e.target.value)}
          //   disabled={isLoading}
        />
      </FormRowVertical>
      {found && <span>Password Remainder: {found.Remainder}</span>}
      <FormRowVertical>
        <Button disabled={isLoading} variation="login">
          Log in
        </Button>
      </FormRowVertical>
      <StyledButton
        size="small"
        onClick={() => navigate("/recover")}
        style={{}}
      >
        Forgotten password
      </StyledButton>
    </Form>
  );
}

export default LoginForm;

import React, { useContext, useState } from "react";
import { CalendarContext } from "../pages/HomePage";
import styled from "styled-components";
const ChangeButton = styled.button`
  height: 2rem;
  width: 5rem;
  font-weight: bold;
  background-color: ${(props) =>
    props.disabled ? "var(--color-brand-600)" : ""};
  color: ${(props) => (props.disabled ? "var(--color-grey-200)" : "")};
  border-radius: ${(props) =>
    props.value === "m" ? "0.8rem 0 0 0.8rem" : "0 0.8rem 0.8rem 0"};
  border: none;
  cursor: ${(props) => (!props.disabled ? "pointer" : "")};
`;

function ViewChanger() {
  const { active, setActive } = useContext(CalendarContext);
  return (
    <div style={{ marginLeft: "2rem" }}>
      <b>View: </b>
      <ChangeButton
        disabled={active === "m"}
        size="small"
        value={"m"}
        onClick={(e) => setActive(e.target.value)}
      >
        Monthly
      </ChangeButton>
      <ChangeButton
        disabled={active === "w"}
        size="small"
        value={"w"}
        onClick={(e) => setActive(e.target.value)}
      >
        Weekly
      </ChangeButton>
    </div>
  );
}
export default ViewChanger;

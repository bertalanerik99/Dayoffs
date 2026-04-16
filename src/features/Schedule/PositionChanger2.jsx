import { useForm } from "react-hook-form";
import Form from "../../ui/Form";
import Button from "../../ui/Button";

import styled from "styled-components";
import React, { useState } from "react";
import { ListBox } from "primereact/listbox";
const Select = styled.select`
  overflow: hidden;
  width: 100%;
  border: none;

  background-color: inherit;
`;
const Option = styled.option`
  font-size: 1.2rem;
`;
function PositionChanger({ selected, setSelected }) {
  const { register, formState, handleSubmit, reset } = useForm();
  function onSubmit() {
    console.log(selected);
  }
  return (
    <Form type="modal" onSubmit={handleSubmit(onSubmit)}>
      <Select
        size={6}
        value={selected}
        onChange={(e) => setSelected(e.target.value)}
      >
        <Option value="M">Mission</Option>
        <Option value="MD">Mission (domestic)</Option>
        <Option value="T">Training</Option>
        <Option value="T4">Half day training</Option>
        <Option value="SO">Spread over</Option>
        <Option value="OO">Out of office</Option>
      </Select>
    </Form>
  );
}

export default PositionChanger;

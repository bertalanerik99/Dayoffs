import styled from "styled-components";
import StyledSign from "./Sign";
import { ListBox } from "primereact/listbox";
import { useState } from "react";
const StyledContainer = styled.div`
  display: flex;
  justify-content: space-around;
  border-top: solid 2px black;
  margin-top: 1rem;
  width: 40rem;
`;
const StyledDiv = styled.div`
  display: grid;
  grid-template-columns: 2.4rem 1fr;
  margin: 0.4rem;
`;
const StyledName = styled.div``;

function ModalBody({
  positions1,
  positions2,
  selectedPosition,
  setSelectedPosition,
  setExtraEvent,
}) {
  const positionTemplate = (option) => {
    return (
      <StyledDiv>
        <StyledSign color={option.code}>{option.code}</StyledSign>
        <StyledName>{option.name}</StyledName>
      </StyledDiv>
    );
  };

  return (
    <StyledContainer className="card flex justify-content-center">
      <ListBox
        value={selectedPosition}
        onChange={(e) => setSelectedPosition(e.value)}
        options={positions1}
        optionLabel="name"
        itemTemplate={positionTemplate}
        listStyle={{
          maxHeight: "250px",
          backgroundColor: "var(--Surface-a20)",
        }}
      />
      <ListBox
        value={selectedPosition}
        onChange={(e) => setExtraEvent(e.value)}
        options={positions2}
        optionLabel="name"
        itemTemplate={positionTemplate}
        listStyle={{
          maxHeight: "250px",
          backgroundColor: "var(--Surface-a20)",
        }}
      />
    </StyledContainer>
  );
}

export default ModalBody;

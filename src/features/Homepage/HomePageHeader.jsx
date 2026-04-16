import styled from "styled-components";
import Row from "../../ui/Row";
import Heading from "../../ui/Heading";
import ViewChanger from "../../ui/ViewChanger";
import { Calendar } from "primereact/calendar";
import { useContext, useState } from "react";
import { CalendarContext } from "../../pages/HomePage";
const StyledConatiner = styled.div`
  width: 90vh;
  display: grid;
  grid-template-columns: 1fr 10rem 15rem;
`;

function Homepageheader() {
  const { maxDate, minDate, setDate, date, active, showWeek } =
    useContext(CalendarContext);
  return (
    <Row type="horizontal">
      <StyledConatiner>
        <Heading>Make up your Schedule</Heading>
        <Calendar
          minDate={minDate}
          maxDate={maxDate}
          value={date}
          onChange={(e) => setDate(e.value)}
          view="month"
          dateFormat="MM yy"
          className="h-2rem"
          disabled={active === "w"}
        />
        {showWeek && <ViewChanger />}
      </StyledConatiner>
    </Row>
  );
}

export default Homepageheader;

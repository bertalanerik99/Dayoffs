import styled from "styled-components";

const StyledName = styled.td`
  text-align: center;
  font-weight: bold;
  padding: 0.6rem;
  font-size: 1.2rem;
  width: 14.28%;
`;

function DaysName() {
  const days = ["Mon", "Tue", "Wed", "Thur", "Fri", "Sat", "Sun"];
  return (
    <thead>
      <tr>
        {days.map((i) => (
          <StyledName key={i}>{i}</StyledName>
        ))}
      </tr>
    </thead>
  );
}

export default DaysName;

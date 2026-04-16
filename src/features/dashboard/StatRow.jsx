import Row from "../../ui/Row";
import Stat from "./Stat";
import { PiBuildingOfficeBold } from "react-icons/pi";
import { FaPaperPlane } from "react-icons/fa6";
import { ImHome } from "react-icons/im";
import styled from "styled-components";

const StyledContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  width: 90%;
`;

function StatRow({ data, day }) {
  const HO = data.filter(
    (d) => d.MonthlyPosition.days[day].attendance === "HO"
  ).length;
  const O = data.filter(
    (d) => d.MonthlyPosition.days[day].attendance === "O"
  ).length;
  const Do = data.filter(
    (d) =>
      d.MonthlyPosition.days[day].attendance === "D1" ||
      d.MonthlyPosition.days[day].attendance === "D2" ||
      d.MonthlyPosition.days[day].attendance === "D0" ||
      d.MonthlyPosition.days[day].attendance === "PL"
  ).length;

  const HOper = HO / data.length;
  const Oper = O / data.length;
  const Doper = Do / data.length;
  return (
    <Row type="horizontal-v2">
      <StyledContainer>
        <Stat
          icon={<PiBuildingOfficeBold />}
          color="yellow"
          title="In the office"
          value={Math.round(Oper * 100) + "%" + ` (${O})`}
        />
        <Stat
          icon={<ImHome />}
          color="red"
          title="At home"
          value={Math.round(HOper * 100) + "%" + ` (${HO})`}
        />
        <Stat
          icon={<FaPaperPlane />}
          color="blue"
          title="Day-off"
          value={Math.round(Doper * 100) + "%" + ` (${Do})`}
        />
      </StyledContainer>
    </Row>
  );
}

export default StatRow;

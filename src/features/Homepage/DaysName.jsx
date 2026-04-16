import styled from "styled-components";
import { days } from "../../utils/dateHelpers";
const StyledTd = styled.th`
  max-width: 2.5rem;
`;
function DaysName() {
  return days.map((name, i) => <StyledTd key={i}>{name}</StyledTd>);
}
export default DaysName;

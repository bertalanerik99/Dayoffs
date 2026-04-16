import { data } from "autoprefixer";
import { createContext, useContext } from "react";
import styled from "styled-components";
import { useAllUser } from "../features/NewUser/useAllUser";

const Empty = styled.p`
  font-size: 1.6rem;
  font-weight: 500;
  text-align: center;
  margin: 2.4rem;
`;
const StyledBody = styled.section`
  margin: 0.4rem 0;
`;
const CommonRow = styled.div`
  display: grid;
  grid-template-columns: ${(props) => props.columns};
  column-gap: 2rem;
  align-items: center;
  transition: none;
`;
const StyledTable = styled.div`
  border: 1px solid var(--color-grey-200);
  border-radius: 7px;
  background-color: var(--color-grey-0);
  margin: 0 1rem;
`;
const StyledHeader = styled(CommonRow)`
  padding: 1rem 2.4rem;
  text-align: left;
  font-weight: 900;
  background-color: var(--color-grey-50);
  border-bottom: 1px solid var(--color-grey-100);
  color: var(--color-grey-600);
`;
const StyledRow = styled(CommonRow)`
  padding: 0.8rem 2.4rem;

  &:not(:last-child) {
    border-bottom: 1px solid var(--color-grey-100);
  }
`;
const TableContext = createContext();

function Table({ columns, children }) {
  return (
    <TableContext.Provider value={{ columns }}>
      <StyledTable role="table">{children}</StyledTable>
    </TableContext.Provider>
  );
}
function Header({ children }) {
  const { columns } = useContext(TableContext);
  return (
    <StyledHeader role="row" as="header" columns={columns}>
      {children}
    </StyledHeader>
  );
}
const Footer = styled.footer`
  background-color: var(--color-grey-50);
  display: flex;
  justify-content: center;
  padding: 1.2rem;

  /* This will hide the footer when it contains no child elements. Possible thanks to the parent selector :has 🎉 */
  &:not(:has(*)) {
    display: none;
  }
`;
function Row({ children }) {
  const { columns } = useContext(TableContext);
  return (
    <StyledRow role="row" columns={columns}>
      {children}
    </StyledRow>
  );
}
function Body({ data, render }) {
  if (!data.length) {
    return <Empty>No data to show</Empty>;
  }
  return <StyledBody>{data.map(render)}</StyledBody>;
}
Table.Header = Header;
Table.Body = Body;
Table.Row = Row;
Table.Footer = Footer;
export default Table;
//compound component

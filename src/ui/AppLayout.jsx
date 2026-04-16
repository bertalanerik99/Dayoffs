import styled from "styled-components";

import Header from "./Header";
import { Outlet } from "react-router";
import Sidebar from "./Sidebar";
import React from "react";
import { DarkModeProvider } from "../context/DarkModeContext";

const StyledAppLayout = styled.div`
  grid-template-rows: auto 1fr;
  background-color: var(--color-grey-50);
`;
const Main = styled.main`
  height: 100vh;
  display: grid;
  grid-template-columns: 17rem 1fr;
  /* background-color: var(--background); */
  background-color: var(--color-grey-50);
  overflow: scroll;
`;
const Container = styled.div`
  max-width: 120rem;
  margin: 0 auto;
  display: flex;
  width: 100%;
  padding: 4rem 4.8rem 6.4rem;
  flex-direction: column;
  gap: 3.2rem;
`;

function AppLayout() {
  return (
    <React.Fragment>
      <DarkModeProvider>
        <StyledAppLayout>
          <Header />
          <Main>
            <Sidebar />
            <Container>
              <Outlet />
            </Container>
          </Main>
        </StyledAppLayout>
      </DarkModeProvider>
    </React.Fragment>
  );
}

export default AppLayout;

import styled from "styled-components";
import { createContext, useState } from "react";
import { useUpdateCalendar } from "../features/Homepage/useUpdateCalendar";
import { useUser } from "../features/authentication/useUser";
import { useReadSchedule } from "../features/Schedule/useReadSchedule";
import { exporttoxls } from "../utils/exporttoxls";

import CustomCalendar from "../features/Homepage/CustomCalendar";
import HomePageHeader from "../features/Homepage/HomePageHeader";
import HomePageModal from "../ui/HomePageModal";
import NoteList from "../features/Notes/NoteList";
import Row from "../ui/Row";
import Button from "../ui/Button";
import Spinner from "../ui/Spinner";
import { useGetNotes } from "../features/Notes/useGetNotes";
import useGetTasks from "../features/tasks/useGetTasks";
import WeekTable from "../features/Homepage/WeekTable";
import { useGetNotesForPagination } from "../features/Notes/useGetNotesForPagination";
const CalendarContext = createContext();
const HomePageContainer = styled.div`
  display: grid;
  width: 100%;
  grid-template-columns: 60% 40%;
  align-items: start;
`;
function HomePage() {
  const { user, isLoading: isloading1 } = useUser();
  const [showModal, setShowModal] = useState(false);
  const [modalData, setModalData] = useState({});
  const [showWeek, setShowWeek] = useState(true);
  const [date, setDate] = useState(new Date());
  const { newCalendar, maxDate, minDate, year, month } =
    useUpdateCalendar(date);
  const [active, setActive] = useState("m");
  const { data: { data } = {}, isLoading } = useReadSchedule({
    ID: user.id,
    year,
    month,
  });
  const { data: notes, isLoading: isLoading3 } = useGetNotes({
    UID: user.id,
    startDate: new Date(year, month, 1),
    endDate: new Date(year, month + 1, 1),
    year,
    month,
  });
  const { data: tasks, isLoading: isLoading4 } = useGetTasks({ UID: user.id });
  const {
    data: notesPag,
    isLoading: isLoading5,
    count,
  } = useGetNotesForPagination({
    UID: user.id,
    startDate: new Date(year, month, 1),
    endDate: new Date(year, month + 1, 1),
    year,
    month,
  });

  if (isLoading || isloading1 || isLoading3 || isLoading4 || isLoading5)
    return <Spinner></Spinner>;

  return (
    <CalendarContext.Provider
      value={{
        newCalendar,
        maxDate,
        minDate,
        setDate,
        date,
        active,
        setActive,
        ID: user.id,
        year,
        month,
        setShowModal,
        setModalData,
        notes,
        data,
        tasks,
        fetchingData: isLoading,
        setShowWeek,
        showWeek,
      }}
    >
      <HomePageHeader />
      <HomePageContainer>
        {active === "m" ? <CustomCalendar /> : <WeekTable />}
        <NoteList UID={user.id} data={notesPag} count={count} />
      </HomePageContainer>
      <Row type="horizontal">
        {active === "m" && (
          <Button
            disabled={active === "w"}
            onClick={() => exporttoxls({ user, year, month, data })}
          >
            XLS Export
          </Button>
        )}
        {showModal && <HomePageModal key={Math.random()} data={modalData} />}
      </Row>
    </CalendarContext.Provider>
  );
}

export { HomePage, CalendarContext };

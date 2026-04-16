import { getDate, getMonth, getYear } from "date-fns";
import InfoTable from "../features/dashboard/InfoTable";
import StatRow from "../features/dashboard/StatRow";
import { useGetAllSchedule } from "../features/dashboard/useGetAllSchedule";
import Heading from "../ui/Heading";
import Spinner from "../ui/Spinner";

function Dashboard() {
  const date = new Date();
  const month = getMonth(date);
  const year = getYear(date);
  const day = getDate(date);
  const { data, isLoading } = useGetAllSchedule({ month, year });
  console.log(data);
  if (isLoading) return <Spinner></Spinner>;
  return (
    <>
      <Heading as="h1">Dashboard</Heading>
      <StatRow data={data} day={day} />
      <InfoTable />
    </>
  );
}

export default Dashboard;

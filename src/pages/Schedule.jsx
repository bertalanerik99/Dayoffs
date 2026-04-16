import { updateJson } from "../services/updateJSON";
import { createJson } from "../services/createJSON";
//import useCreateSchedule from "../features/Schedule/useCreateSchedule";
import Heading from "../ui/Heading";
import Row from "../ui/Row";
import Card from "../ui/Card";
import Button from "../ui/Button";
import Spinner from "../ui/Spinner";

import { getMonth, getYear } from "date-fns";
import { useReadAllSchedule } from "../features/Schedule/useReadAllScedule";
import { getMonths, getYearForMonth, Year } from "../utils/dateHelpers";
import { Months } from "../utils/dateHelpers";

import useCreateSchedule from "../features/Schedule/useCreateSchedule";
function Schedule() {
  const today = new Date();
  const thisYear = getYear(today);
  const thisMonth = getMonth(today);
  const years = getYearForMonth({ thisYear, thisMonth });
  const months = getMonths({ thisMonth });
  //updateJson({ year, month, newdata, day });
  //useCreateSchedule();
  // const [clickValue, setClcikValue] = useState();
  // const { isLoading } = useReadAllSchedule({
  //   year: thisYear,
  //   month: thisMonth,
  // });

  // if (isLoading) {
  //   return <Spinner />;
  // }

  return (
    <>
      <Heading as="h1">Schedule</Heading>

      <Row type="horizontal-v2">
        <Card thisYear={years[0]} thisMonth={months[0]}>
          <Card.Year>{years[0]}</Card.Year>
          <Card.Month>{Months[thisMonth % 12]}</Card.Month>
          <Card.Message>
            You have not, generated your schedul for {Months[months[0]]}
          </Card.Message>
          <Card.Generate></Card.Generate>
        </Card>

        <Card thisYear={years[1]} thisMonth={months[1]}>
          <Card.Year>{years[1]}</Card.Year>
          <Card.Month>{Months[months[1]]}</Card.Month>
          <Card.Message>
            You have not, generated your schedul for {Months[months[1]]}
          </Card.Message>
          <Card.Generate></Card.Generate>
        </Card>

        <Card thisYear={years[2]} thisMonth={months[2]}>
          <Card.Year>{years[2]}</Card.Year>
          <Card.Month>{Months[months[2]]}</Card.Month>
          <Card.Message>
            You have not, generated your schedul for {Months[months[2]]}
          </Card.Message>
          <Card.Generate></Card.Generate>
        </Card>
      </Row>
      <Row type="horizontal-v2">
        <Card thisYear={years[3]} thisMonth={months[3]}>
          <Card.Year>{years[3]}</Card.Year>
          <Card.Month>{Months[months[3]]}</Card.Month>
          <Card.Message>
            You have not, generated your schedul for {Months[months[3]]}
          </Card.Message>
          <Card.Generate></Card.Generate>
        </Card>
        <Card thisYear={years[4]} thisMonth={months[4]}>
          <Card.Year>{years[4]}</Card.Year>
          <Card.Month>{Months[months[4]]}</Card.Month>
          <Card.Message>
            You have not, generated your schedul for {Months[months[4]]}
          </Card.Message>
          <Card.Generate></Card.Generate>
        </Card>

        <Card thisYear={years[5]} thisMonth={months[5]}>
          <Card.Year>{years[5]}</Card.Year>
          <Card.Month>{Months[months[5]]}</Card.Month>
          <Card.Message>
            You have not, generated your schedul for {Months[months[5]]}
          </Card.Message>
          <Card.Generate></Card.Generate>
        </Card>
      </Row>
    </>
  );
}

export default Schedule;

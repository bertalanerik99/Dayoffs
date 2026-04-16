import { useQuery } from "@tanstack/react-query";
import { getTasks } from "../../services/apiTasks";
import { useSearchParams } from "react-router";

export function useGetTasks() {
  const [searchParams] = useSearchParams();
  //Filter
  const filterValue = searchParams.get("status");
  const filterValue2 = searchParams.get("prio");
  const filter =
    !filterValue || filterValue === "all"
      ? null
      : { field: "Status", value: filterValue };
  const filter2 =
    !filterValue2 || filterValue2 === "all"
      ? null
      : { field: "Priority", value: filterValue2 };
  //SORT
  const sortByRow = searchParams.get("sortBy") || "DueDate-asc";
  const [field, direction] = sortByRow.split("-");
  const sortBy = { field, direction };
  //Pag

  //const page = !searchParams.get("page") ? 1 : Number(searchParams.get("page"));
  //Azért csináltam így hogy ha a főoldalon vagyok és a notok között akarok váltani akkor ne frissítse le a task queryt ez miatt
  let page = 1;

  if (window.location.pathname !== "/homepage") {
    page = !searchParams.get("page") ? 1 : Number(searchParams.get("page"));
  }
  const { data: { data: data, count } = {}, isLoading } = useQuery({
    queryKey: ["Tasks", filter, filter2, sortBy, page],
    queryFn: () => getTasks({ filter, filter2, sortBy, page }),
  });

  return { data, isLoading, count };
}

export default useGetTasks;

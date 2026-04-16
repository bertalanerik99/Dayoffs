import TableOperation from "../../ui/TableOperations";
import Filter from "../../ui/Filter";
import SortBy from "../../ui/SortBy";
function TaskTableOperations() {
  return (
    <TableOperation>
      <Filter
        filterParam="prio"
        options={[
          { value: "all", label: "All" },
          { value: "low", label: "Low" },
          { value: "medium", label: "Medium" },
          { value: "high", label: "High" },
        ]}
      />
      <Filter
        filterParam="status"
        options={[
          { value: "all", label: "All" },
          { value: "new", label: "New" },
          { value: "inprogress", label: "In Progress" },
          { value: "done", label: "Done" },
        ]}
      />
      <SortBy
        options={[
          { value: "DueDate-asc", label: "Sort by Due Date (More urgent)" },
          { value: "DueDate-dsc", label: "Sort by Due Date (Less urgent)" },
          {
            value: "created_at-asc",
            label: "Sort by Creation Date (Oldest first)",
          },
          {
            value: "created_at-desc",
            label: "Sort by Creation Date (Latest first)",
          },
          // {
          //   value: "id-asc",
          //   label: "Sort by id (Latest first)",
          // },
          // {
          //   value: "id-desc",
          //   label: "Sort by id (Oldest first)",
          // },
        ]}
      />
    </TableOperation>
  );
}

export default TaskTableOperations;

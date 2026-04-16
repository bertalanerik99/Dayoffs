import { useSearchParams } from "react-router";
import Select from "./Select";

function SortBy({ options }) {
  const [serachParams, setSearchPaarams] = useSearchParams();
  const sortBy = serachParams.get("sortBy") || "";
  function handleChange(e) {
    serachParams.set("sortBy", e.target.value);
    setSearchPaarams(serachParams);
  }
  return (
    <Select
      options={options}
      type="white"
      value={sortBy}
      onChange={handleChange}
    ></Select>
  );
}

export default SortBy;

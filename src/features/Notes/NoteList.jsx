import Input from "../../ui/Input";
import Button from "../../ui/Button";
import Heading from "../../ui/Heading";
import Row from "../../ui/Row";
import Spinner from "../../ui/Spinner";
import Table from "../../ui/Table";
import NoteRow from "./NoteRow";
import { useGetNotes } from "./useGetNotes";
import { useState } from "react";
import Pagination from "../../ui/Pagination";

function NoteList({ data, count }) {
  const [search, setSearch] = useState("");
  let searchedData = data.filter((note) =>
    note.Message.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <Table columns="8rem 1fr 2rem">
      <Row type="horizontal-v2">
        <Heading as="h2" style={{ textAlign: "center", marginTop: "1.2rem" }}>
          Your Notes
        </Heading>
        <Input
          placeholder="Search between the notes"
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        ></Input>
      </Row>
      <Table.Header>
        <div>Date</div>
        <div>Note</div>
        <div></div>
      </Table.Header>
      <Table.Body
        data={searchedData}
        render={(data) => <NoteRow data={data} key={data.id}></NoteRow>}
      ></Table.Body>
      <Table.Footer>
        <Pagination count={count}></Pagination>
      </Table.Footer>
    </Table>
  );
}

export default NoteList;

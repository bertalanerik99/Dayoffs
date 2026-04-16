import { useForm } from "react-hook-form";
import Form from "../../ui/Form";
import Button from "../../ui/Button";

import styled from "styled-components";
import React, { useState } from "react";
import { ListBox } from "primereact/listbox";
import Badge from "../../ui/Badge";
import { colors } from "../../utils/colorHelpers";
import FormRow from "../../ui/FormRow";
import { Dropdown } from "primereact/dropdown";
import { positions1 } from "../../utils/positionHelpers";
import { Input } from "postcss";

function PositionChanger({ selected, setSelected, info }) {
  const [selectedPosition, setSelectedPosition] = useState(null);

  return (
    <div className="card flex justify-content-center">
      <ListBox
        value={selectedPosition}
        onChange={(e) => setSelectedPosition(e.value)}
        options={positions1}
        optionLabel="name"
        className="w-full md:w-14rem"
      />
    </div>
  );
}

export default PositionChanger;

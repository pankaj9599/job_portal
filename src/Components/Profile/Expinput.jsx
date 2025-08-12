import fields from "../Data/Profile";
import SelectInput from "./SelectInput";
import { Textarea } from "@mantine/core";
import { useState } from "react";

const Expinput = () => {
  const select = fields;
  const [about, setAbout] = useState("");

  return (
    <div>
      <div>Edit Experience</div>
      <div className="flex gap-10 [&>*]:w-1/2">
        <SelectInput {...select[0]} />
        <SelectInput {...select[1]} />
      </div>
      <SelectInput {...select[2]} />
      <Textarea
        value={about}
        placeholder="Enter about yourself..."
        autosize
        minRows={3}
        onChange={(event) => setAbout(event.currentTarget.value)}
      />
    </div>
  );
};

export default Expinput;

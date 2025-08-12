import { useState } from "react";
import Expinput from "./Expinput";
import { Button } from "@mantine/core";
const Experience = (props) => {
  return !edit ? (
    <div className="flex flex-col gap-2">
      {/* Header Section */}
      <div className="flex justify-between">
        <div className="flex gap-2 items-center">
          <div className=" flex items-center justify-center p-2 bg-mine-shaft-800 rounded-md h-12 w-12">
            <img
              className="h-7"
              src={`/Icons/${props.company}.png`}
              alt="Google Logo"
            />
          </div>
          <div className="flex flex-col gap-1">
            <div className="font-semibold">{props.title}</div>
            <div className="text-sm text-mine-shaft-300">
              {props.company} &bull; {props.location}
            </div>
          </div>
        </div>
        <div className="text-sm text-mine-shaft-300">
          {props.startDate} - {props.endDate}
        </div>
      </div>

      {/* Description */}
      <div className="text-sm text-mine-shaft-300 text-justify">
        {props.description}
      </div>
{
  props.edit?<div className="flex justify-end gap-6">
        <Button color="brightSun.4" variant="outline">
          Edit
        </Button>
        <Button color="red.8" variant="light">
          Delete
        </Button>
      </div>:null}
    </div>
  ) : (
    <Expinput />
  );
};

export default Experience;

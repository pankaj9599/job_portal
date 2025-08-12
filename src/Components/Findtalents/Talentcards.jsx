import React from "react";
import {
  IconHeart,
  IconMapPin,
  IconCalendarWeek,
  IconBan,IconCircleCheck
} from "@tabler/icons-react";
import dayjs from 'dayjs';
import { useRef } from 'react';
import { IconClock } from '@tabler/icons-react';
import { TimeInput } from '@mantine/dates';
import { DateInput } from '@mantine/dates';
import { Divider, Text, Button } from "@mantine/core";
import { Link } from "react-router-dom";
import { useDisclosure } from "@mantine/hooks";
import { Modal } from "@mantine/core";
import {useState} from "react"
function Talentcards(props) {
    const [value, setValue] = useState("");
    const timeRef = useRef(null);
  const [opened, { open, close }] = useDisclosure(false);
  return (
    <div className="flex flex-col bg-mine-shaft-900 w-96 m-4 rounded-xl hover:scale-105 transition-transform duration-300">
      {/* Top Row */}
      <div className="flex gap-2 m-2">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-mine-shaft-600 p-1">
          <img
            src={`/Icons/${props.company}.png`}
            className="rounded-xl w-full h-full object-cover"
          />
        </div>
        <div className="flex flex-col flex-grow">
          <div className="font-semibold">{props.name}</div>
          <div className="text-xs text-mine-shaft-300">
            {props.role} &bull; {props.company}
          </div>
        </div>
        <div className="hover:cursor-pointer hover:scale-105 hover:text-bright-sun-400">
          <IconHeart />
        </div>
      </div>

      {/* Tags */}
      <div className="flex justify-start items-center gap-2 m-2 text-sm  text-bright-sun-400">
        <div className="bg-mine-shaft-800 rounded-xl p-1">
          {props.topSkills[0]}
        </div>
        <div className="bg-mine-shaft-800 rounded-xl p-1">
          {props.topSkills[1]}
        </div>
        <div className="bg-mine-shaft-800 rounded-xl p-1">
          {props.topSkills[2]}
        </div>
      </div>

      {/* Description */}
      <div className="text-xs m-3">
        <Text size="xs" lineClamp={3}>
          {props.about}
        </Text>
      </div>

      <Divider size="sm" color="mineShaft.5" className=" mx-3 my-2 " />

      {props.invited?<div className="flex gap-1 justify-center text-bright-sun-200 "> <IconCalendarWeek stroke={1.5} /> Interview: 23 August, 3:00 PM </div>:
      <div className="flex justify-between px-2 mb-3 text-sm">
        <div> &#8377; {props.salaryRange}</div>
        <div className="flex items-center hover:scale-105 hover:text-bright-sun-400 ">
          <IconMapPin size={24} className="mr-1" />
          <div className="mr-2">{props.location}</div>
        </div>
      </div>
      }
      <Divider size="sm" color="mineShaft.5" className="mx-3 my-2" />
      <div className="flex justify-between gap-3 mx-3 [&>*]:w-1/2 [&>*]:p-1">
      {props.invited?<div> <Button  color="brightSun.4" variant="outline" fullWidth>
              Accept
            </Button></div>:
        <div>
          <Link to="/talentprofile" className="flex-1">
            <Button color="brightSun.4" variant="outline" fullWidth>
              Profile
            </Button>
          </Link>
        </div>
        }
          {props.invited?<div> <Button  color="brightSun.4" variant="light" fullWidth>
Reject            </Button></div>:<div className="flex-1">
          {props.posted ? (
            <Button
              onClick={open}
              rightSection={<IconCalendarWeek stroke={1.5} />}
              color="brightSun.4"
              variant="light"
              fullWidth
            >
              Schedule
            </Button>
          ) : (
            <Button color="brightSun.4" variant="light" fullWidth>
              Message
            </Button>
          )}
        </div>}
      </div>
      <Modal opened={opened} onClose={close} className=" rounded-xl bg-slate-50 p-4" title="Schedule Interview" centered>
        <div className="flex flex-col gap-4 ">
         {/* Date Picker */}
      <DateInput
        value={value}
        minDate={new Date()} // prevents past dates
        onChange={setValue}
        label="Date"
        placeholder="Enter Date"
      />

      {/* Time Picker with programmatic open */}
      <TimeInput
        label="Time"
        ref={timeRef}
        onClick={() => timeRef.current?.showPicker()} // manually trigger picker
      />
<Button variant="light" color="brightSun.4">Schedule</Button>

      </div>
      </Modal>
    </div>
  );
}

export default Talentcards;

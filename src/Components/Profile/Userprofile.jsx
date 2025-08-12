import React from "react";
import {
  IconMapPin,
  IconPencil,
  IconCheck,
  IconDeviceFloppy,
} from "@tabler/icons-react";
import Selectoptions from "./Selectoptions";
import {
  Button,
  Divider,
  ActionIcon,
  Textarea,
  TagsInput,
} from "@mantine/core";
import Experience from "../Talentprofile/Experience";
import Certicard from "../Talentprofile/Certicard";
import { useState } from "react";
import { profilefields } from "../../Data/Data";
function Userprofile(props) {

  const [skil, setskill] = useState(props.skills || []);
  const [about, setabout] = useState("");
  const select = profilefields;
  const [edit, setedit] = useState([false, false, false, false, false]);
  const handleedit = (i) => {
    const newedit = [...edit];
    newedit[i] = !newedit[i];
    setedit(newedit);
    console.log(newedit);
  };
  return (
    <div className="max-w-6xl mx-auto p-4">
      {/* Cover photo */}
      <div className="relative">
        <img
          src="/Background/2.jpeg"
          alt="cover"
          className="rounded-t-3xl w-full h-64 object-cover"
        />
        <img
          src="avatar1.png"
          alt="avatar"
          className="w-40 h-40 rounded-full absolute -bottom-12 left-10 border-8 border-mine-shaft-900 object-cover"
        />
      </div>

      {/* Profile details */}
      <div className="pt-16 px-4 flex flex-col gap-2">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold text-mine-shaft-100 flex items-center gap-4">
              {props.name}
              <ActionIcon
                onClick={() => handleedit(0)}
                color="brightSun.4"
                size="lg"
                variant="filled"
              >
                {edit[0] ? <IconDeviceFloppy /> : <IconPencil />}
              </ActionIcon>
            </h1>
            {!edit[0] && (
              <div className="mt-8">
                <p className="text-mine-shaft-400 mt-1">
                  {props.role} • {props.company}
                </p>
                <div className="flex items-center text-mine-shaft-500 mt-1">
                  <IconMapPin size={20} className="mr-2" />
                  <span>{props.location}</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {edit[0] && (
          <div
            className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 
                  transition-all delay-150 duration-300 ease-in-out 
                  opacity-100 scale-100 "
          >
            <Selectoptions {...select[0]} />
            <Selectoptions {...select[1]} />
            <Selectoptions {...select[2]} />
          </div>
        )}
      </div>

      {/* About Section */}
      <div className="mt-12">
        <h2 className="text-xl font-semibold text-mine-shaft-100 mb-2 flex justify-between">
          About{" "}
          <ActionIcon
            onClick={() => handleedit(1)}
            color="brightSun.4"
            size="lg"
            variant="filled"
          >
            {edit[1] ? <IconDeviceFloppy /> : <IconPencil />}
          </ActionIcon>
        </h2>
        {edit[1] ? (
          <Textarea
            placeholder="write brief about yourself"
            autosize
            minRows={2}
            maxRows={4}
            value={about}
            onChange={(event) => setabout(event.currentTarget.value)}
          />
        ) : (
          <p className="text-mine-shaft-300">{about}</p>
        )}
      </div>

      {/* Skills Section */}
      <div className="mt-10">
        <h2 className="text-xl font-semibold text-mine-shaft-100 mb-4 flex justify-between">
          Skills{" "}
          <ActionIcon
            onClick={() => handleedit(2)}
            color="brightSun.4"
            size="lg"
            variant="filled"
          >
            {edit[2] ? <IconDeviceFloppy /> : <IconPencil />}
          </ActionIcon>
        </h2>
        <div
          className="flex flex-wrap gap-3 bg-mine-shaft-800 rounded-2xl p-4 
                [&_input]:p-2 "
        >
          {edit[2] ? (
            <TagsInput
              data={[]}
              value={skil}
              onChange={setskill}
              className="w-full   "
              placeholder="Enter your tech stack"
            />
          ) : (
            props.skills?.map((skill, index) => (
              <div
                key={index}
                className="text-sm bg-opacity-10 bg-bright-sun-400 text-bright-sun-300 rounded-xl px-3 py-1"
              >
                {skill}
              </div>
            ))
          )}
        </div>
      </div>

      {/* Experience Section */}
      <div className="mt-10">
        <h2 className="text-xl font-semibold text-mine-shaft-100 mb-4 flex justify-between">
          Experience{" "}
          <ActionIcon
            onClick={() => handleedit(3)}
            color="brightSun.4"
            size="lg"
            variant="filled"
          >
            {edit[3] ? <IconDeviceFloppy /> : <IconPencil />}
          </ActionIcon>
        </h2>
        {props.experience?.map((exp, index) => (
          <div key={index} className="mb-6">
            <Experience {...exp} edit={edit[3]} />
            {index !== props.experience.length - 1 && (
              <Divider className="my-4" />
            )}
            <div>
             
            </div>
          </div>
        ))}
      </div>

      {/* Certifications Section */}
      <div className="mt-10">
        <h2 className="text-xl font-semibold text-mine-shaft-100 mb-4 flex justify-between">
          Certifications{" "}
          <ActionIcon
            onClick={() => handleedit(4)}
            color="brightSun.4"
            size="lg"
            variant="filled"
          >
            {edit[4] ? <IconDeviceFloppy /> : <IconPencil />}
          </ActionIcon>
        </h2>
        {props.certifications?.map((certi, index) => (
          <div key={index} className="mb-6">
            <Certicard {...certi} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Userprofile;

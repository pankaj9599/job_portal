import React from "react";
import { IconBookmark, IconClock,IconEdit ,IconTrash} from "@tabler/icons-react";
import { Divider, Text, Button } from "@mantine/core";
import { Link } from "react-router-dom";
import { card } from "../../Data/Data";
import { ActionIcon } from "@mantine/core";
import { skills } from "../../Data/Data";
import { desc } from "../../Data/Data";
// @ts-ignore
import DOMPurify from "dompurify";
   
function Description(props) {
  const data = DOMPurify.sanitize(desc);
  return (
    <div className=" px-5 w-full">
      {/* Top Row */}
      <div className="flex gap-2 m-4 justify-between">
        {/* Logo */}
        <div className="flex h-24 w-24 items-center justify-center rounded-xl bg-mine-shaft-600 p-1">
          <img
            src={`/Icons/Google.png`}
            alt="logo"
            className="rounded-xl w-full h-full object-cover"
          />
        </div>

        {/* Job Title + Info */}
        <div className="flex flex-col flex-grow">
          <div className="font-semibold text-4xl">Software Engineer</div>
          <div className="text-lg text-mine-shaft-300">
            Google &#x2022; 25 Applicants
          </div>
        </div>

        {/* Bookmark */}
        <div className="flex flex-col gap-3">
          <Link to={"/postjob"}>
            <Button className=" flex gap-1 !h-10"color="brightSun.4" size="xl" variant="light">
             <div> {props.edit ? "Edit" : "Apply"}</div> <IconEdit stroke={1.5} className="pl-1"/>
            </Button>
          </Link>
          {props.edit ? (
            <Button color="brightSun.4" size="sm" variant="outline">
               <div>Delete</div> <IconTrash stroke={1.5} className="pl-1" />
            </Button>
          ) : (
            <IconBookmark
              size={45}
              className="hover:cursor-pointer h-9 hover:scale-105 hover:text-bright-sun-400"
            />
          )}
        </div>
      </div>
      <Divider my="xl" />

      <div className="flex justify-between ">
        {card.map((item, index) => (
          <div key={index} className="flex flex-col items-center gap-1">
            <ActionIcon
              color="brightSun.4"
              className="!h-12 !w-12"
              variant="light"
              radius="xl"
              aria-label={item.name}
            >
              <item.icon className="h-4/5 w-4/5" stroke={1.5} />
            </ActionIcon>
            <div className="text-sm text-mine-shaft-300">{item.name}</div>
            <div className="font-semibold">{item.value}</div>
          </div>
        ))}
      </div>
      <Divider my="xl" />
      <div className="my-10">
        <div className="text-3xl font-semibold mb-5">Required Skill</div>
        <div className="flex gap-3 bg-mine-shaft-900 p-5 rounded-2xl flex-wrap">
          {skills.map((skill, index) => (
            <ActionIcon
              key={index}
              color="brightSun.4"
              className="!w-fit !h-fit"
              variant="light"
              p="xs"
              radius="xl"
              aria-label="settings"
            >
              {skill}
            </ActionIcon>
          ))}
        </div>
      </div>

      <div
        className="[&_h4]:text-2xl [&_h4]:my-5 [&_*]:text-mine-shaft-400 [&_li]:marker:text-bright-sun-400 [&_li]:m-2 [&_h4]:text-mine-shaft-300 [&_h4]:font-semibold [&_p]:justify"
        dangerouslySetInnerHTML={{ __html: data }}
      ></div>
      <Divider />

      {/* company card*/}
      <div className="flex  flex-col gap-4 p-4 justify-between bg-mine-shaft-900 rounded-2xl mt-4 ">
        {/* Logo */}
        <div className="flex gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-mine-shaft-600 p-1">
            <img
              src={`/Icons/Google.png`}
              alt="logo"
              className="rounded-xl w-full h-full object-cover"
            />
          </div>

          {/* Job Title + Info */}
          <div className="flex flex-col flex-grow">
            <div className="font-semibold text-2xl">Google</div>
            <div className="text-xs text-mine-shaft-300">10k+ Employees</div>
          </div>

          {/* button */}
          <div className="flex flex-col gap-3">
            <Link to={"/company"}>
              <Button color="brightSun.4" size="sm" variant="light">
                Company Website
              </Button>
            </Link>
          </div>
        </div>
        <div className="text-mine-shaft-300 text-justify">
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Consequuntur
          necessitatibus saepe a odio est quidem! Eligendi qui ullam commodi
          numquam maiores assumenda pariatur sunt provident excepturi atque
          quidem est maxime illo, dolorum rerum culpa natus nobis esse iusto, id
          enim ipsam eveniet totam. Vel suscipit voluptatum magni labore commodi
          placeat!
        </div>
      </div>
    </div>
  );
}

export default Description;

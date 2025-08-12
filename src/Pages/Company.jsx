import React from "react";
import { IconArrowLeft } from "@tabler/icons-react";
import { Button, Divider } from "@mantine/core";
import { Link } from "react-router-dom";
import Companypro from "../Components/Companyprofile/Companypro";
import Similarcards from "../Components/Companyprofile/Similarcards"

function Company() {
  return (
    <div className="bg-mine-shaft-950 min-h-[150vh]  pb-20 font-poppins">
      <Divider size="xs" mx="md" />
      <div className="w-24 mx-4 my-4">
        <Link to="/jobdescription" className="flex-1 gap-2">
          <Button color="brightSun.4" variant="light" fullWidth>
            <IconArrowLeft /> Back
          </Button>
        </Link>
      </div>
      <div className="flex gap-5">
      <div className="w-3/4">

      <Companypro/>
      </div>

        <Divider orientation="vertical"/>
      <div className="w-1/4">
       <Similarcards/>
      </div>

      </div>
    </div>
  );
}

export default Company;

import React, { useState } from "react";
import { notifications } from '@mantine/notifications';
import {IconCheck}from "@tabler/icons-react"
import {
  TextInput,
  PasswordInput,
  Checkbox,
  Button,
  Anchor,
  Radio,
  Group,
} from "@mantine/core";
import { IconLock } from "@tabler/icons-react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "@/Services/UserService";
  import {signupFormValidation} from "@/Services/FormValidation";
const form = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
  accounttype: "APPLICANT",
};

const Signup1 = () => {
  const navigate=useNavigate();
  const [data, setdata] = useState(form);
  const [errors, setErrors] = useState({ password: "", confirmPassword: "" });
  const [formerror,setformerror]=useState(form);
 

const handlechange = (event) => {
  if (typeof event === "string") {
    setdata({ ...data, accounttype: event });
  } else {
    const { name, value } = event.target;
    setdata({ ...data, [name]: value });

    const error = signupFormValidation(name, value);
    setformerror((prev) => ({ ...prev, [name]: error }));
  }
};

const handlesubmit = () => {
  const newFormErrors = {
    name: signupFormValidation("name", data.name),
    email: signupFormValidation("email", data.email),
    password: signupFormValidation("password", data.password),
    confirmPassword:
      data.password !== data.confirmPassword ? "Passwords do not match." : "",
  };

  setformerror(newFormErrors);

  const hasErrors = Object.values(newFormErrors).some((msg) => msg);
  if (hasErrors) return;

  registerUser(data)
    .then((res) => {
      notifications.show({
        title: 'Success!',
        message: 'Account created successfully! 🎉',
        withCloseButton: true,
        icon: <IconCheck style={{ width: 20, height: 20 }} />,
        color: 'teal',
      });
      setTimeout(()=>{
navigate("/login")
      },4000)
    })

   .catch((err) => {
  const errorMsg = err?.response?.data?.errorMessage || 'Something went wrong';
  console.log(response.data)
  notifications.show({
    title: 'Registration Failed',
    message: errorMsg,
    withCloseButton: true,
    color: 'red',
  });
});

};


  return (
    <div className="w-1/2 flex flex-col justify-center items-center gap-5 h-full z-0 ">
      <div className="text-5xl front-semibold">Create account</div>
      <div className="flex flex-col gap-5 text-sm text-mine-shaft-300 w-2/3">
        <TextInput
          radius="md"
          onChange={handlechange}
          name="name"
          label="Full Name"
          value={data.name}
          withAsterisk
          placeholder="your name"
        />
        <TextInput
          radius="md"
          label="Email"
          name="email"
          onChange={handlechange}
          value={data.email}
          withAsterisk
          placeholder="pankaj@gmail.com"
          error={formerror.email}
        />
        <PasswordInput
          leftSection={<IconLock size={18} stroke={1.5} />}
          value={data.password}
          name="password"
          onChange={handlechange}
          label="Password"
          withAsterisk
          placeholder="Enter your password"
           error={formerror.password}
        />
        <PasswordInput
          leftSection={<IconLock size={18} stroke={1.5} />}
          value={data.confirmPassword}
          name="confirmPassword"
          onChange={handlechange}
          label="Confirm Password"
          withAsterisk
          placeholder="Confirm your password"
          // error={errors.confirmPassword}
          error={formerror.confirmPassword}
        />
        <Radio.Group
          value={data.accounttype}
          onChange={handlechange}
          label="You are?"
          withAsterisk
          color="brightSun.4"
        >
          <Group mt="xs">
            <Radio value="APPLICANT" label="Applicant" />
            <Radio value="EMPLOYER" label="Employer" />
          </Group>
        </Radio.Group>
        <Checkbox
          color="brightSun.4"
          label={
            <>
              I accept <Anchor>terms & conditions</Anchor>
            </>
          }
        />

        <Button onClick={handlesubmit} color="brightSun.4" variant="filled">
          Sign up
        </Button>

        <div className="mx-auto text-bright-sun-400 cursor-pointer">
          Have an account?{" "}
          <span onClick={()=>{navigate("/login");setformerror(form);setdata(form)}}>
            <span className="text-blue-400  cursor-pointer">Login</span>
          </span>
        </div>
      </div>
    </div>
  );
};

export default Signup1;

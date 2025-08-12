import React, { useState } from "react";
import { loginUser } from "@/Services/UserService";
import { notifications } from "@mantine/notifications";
import { loginValidation } from "@/Services/FormValidation";
import { useNavigate } from "react-router-dom";
import { IconCheck, IconArrowLeft } from "@tabler/icons-react"; // ✅ Required
import { TextInput, PasswordInput, Button } from "@mantine/core";
import { IconLock } from "@tabler/icons-react";

const form = {
  email: "",
  password: "",
};

const Login = () => {
  const [data, setData] = useState(form);
  const [error, setError] = useState("");
  const [formerror, setformerror] = useState(form);
  const navigate = useNavigate();
  const handleChange = (event) => {
    setformerror({ ...formerror, [event.target.name]: "" });

    setData({ ...data, [event.target.name]: event.target.value });
  };

  const handleSubmit = () => {
    const newFormErrors = {
      email: loginValidation("email", data.email),
      password: loginValidation("password", data.password),
    };

    setformerror(newFormErrors);

    loginUser(data)
      .then((res) => {
        notifications.show({
          title: "Success!",
          message: " successfully logined 🎉",
          withCloseButton: true,
          icon: <IconCheck style={{ width: 20, height: 20 }} />,
          color: "teal",
        });
        setTimeout(() => {
          navigate("/");
        }, 4000);
      })
      .catch((err) => {
        const errorMsg =
          err?.response?.data?.errorMessage || "Something went wrong";
        console.log(err.response?.data);

        notifications.show({
          title: "Login Failed",
          message: errorMsg,
          withCloseButton: true,
          color: "red",
        });
      });
  };

  return (
    <div className="w-1/2 flex flex-col justify-center items-center gap-5 h-full  ">
      <div className="text-5xl font-semibold">Login</div>

      <div className="flex flex-col gap-5 text-sm text-mine-shaft-300 w-2/3">
        <TextInput
          radius="md"
          label="Email"
          name="email"
          withAsterisk
          placeholder="pankaj@gmail.com"
          value={data.email}
          error={formerror.email}
          onChange={handleChange}
        />

        <PasswordInput
          leftSection={<IconLock size={18} stroke={1.5} />}
          label="Password"
          name="password"
          withAsterisk
          placeholder="Enter your password"
          value={data.password}
          error={formerror.password}
          onChange={handleChange}
        />

        {error && <div className="text-red-500 text-sm">{error}</div>}

        <Button onClick={handleSubmit} color="brightSun.4" variant="filled">
          Login
        </Button>

        <div className="flex justify-end items-center text-sm text-bright-sun-400 cursor-pointer">
          Forget password?
        </div>

        <div className="mx-auto">
          Don&apos;t have an account?{" "}
          <span
            onClick={() => {
              navigate("/signup");
              setformerror(form);
              setData(form);
            }}
          >
            <span className="text-blue-400 cursor-pointer">Signup</span>
          </span>
        </div>
      </div>
    </div>
  );
};

export default Login;

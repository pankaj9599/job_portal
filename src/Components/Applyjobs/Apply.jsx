import {
  Divider,
  Button,
  TextInput,
  NumberInput,
  FileInput,
  Textarea,
  Notification,
  rem,
  LoadingOverlay,
} from "@mantine/core";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  IconBookmark,
  IconPaperclip,
  IconEdit,
  IconSend,
  IconCheck,
  IconEyeOff,
  IconEye,
} from "@tabler/icons-react";

function Apply() {
  const [preview, setPreview] = useState(false);
  const [submit, setSubmit] = useState(false);
  const [sec, setSec] = useState(5);
  const navigate = useNavigate();

  const handlePreview = () => {
    setPreview(!preview);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSec = () => {
    setSubmit(true);
    let x = 5;
    const timer = setInterval(() => {
      x--;
      setSec(x);
      if (x === 0) {
        clearInterval(timer);
        navigate("/findjob");
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 1000);
  };

  return (
    <>
      <div className="ml-20 ">
        <LoadingOverlay
          className="!fixed "
          visible={submit}
          zIndex={2000}

          overlayProps={{ radius: "sm", blur: 2 }}
          loaderProps={{ color: "brightSun.4", type: "bars" }}
        />

        <div className="flex gap-2 m-4 justify-between">
          <div className="flex h-24 w-24 items-center justify-center rounded-xl bg-mine-shaft-600 p-1">
            <img
              src={`/Icons/Google.png`}
              alt="logo"
              className="rounded-xl w-full h-full object-cover"
            />
          </div>

          <div className="flex flex-col flex-grow">
            <div className="font-semibold text-4xl">Software Engineer</div>
            <div className="text-lg text-mine-shaft-300">
              Google &#x2022; 25 Applicants
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <IconBookmark
              size={45}
              className="hover:cursor-pointer h-9 hover:scale-105 hover:text-bright-sun-400"
            />
          </div>
        </div>

        <Divider />

        <div className="flex flex-col gap-3 mt-5">
          <div className="text-mine-shaft-200 font-semibold text-2xl">
            Submit Your Application
          </div>

          <div className="flex flex-col gap-5">
            <div className="flex gap-10 [&>*]:w-1/2 ">
              <TextInput
                readOnly={preview}
                variant={preview ? "unstyled" : "default"}
                label={
                  <div>
                    Full Name <span className="text-red-500">*</span>
                  </div>
                }
                placeholder="Pankaj Kumar"
                classNames={{
                  input: "focus:border-bright-sun-400 text-mine-shaft-900",
                }}
              />
              <TextInput
                readOnly={preview}
                variant={preview ? "unstyled" : "default"}
                label={
                  <div>
                    Email Address <span className="text-red-500">*</span>
                  </div>
                }
                placeholder="pankaj@gmail.com"
                classNames={{
                  input: "focus:border-bright-sun-400 text-mine-shaft-900",
                }}
              />
            </div>

            <div className="flex gap-10 [&>*]:w-1/2 ">
              <NumberInput
                readOnly={preview}
                variant={preview ? "unstyled" : "default"}
                hideControls
                label={
                  <div>
                    Contact Number <span className="text-red-500">*</span>
                  </div>
                }
                placeholder="Enter 10-digit phone number"
                classNames={{
                  input: "focus:border-bright-sun-400 text-mine-shaft-900",
                }}
              />
              <TextInput
                readOnly={preview}
                variant={preview ? "unstyled" : "default"}
                label={
                  <div>
                    Portfolio URL <span className="text-red-500">*</span>
                  </div>
                }
                placeholder="https://yourportfolio.com"
                classNames={{
                  input: "focus:border-bright-sun-400 text-mine-shaft-900",
                }}
              />
            </div>

            <div className="flex gap-10 [&>*]:w-1/2 ">
              <FileInput
                disabled={preview}
                leftSection={<IconPaperclip stroke={1.5} size={20} />}
                label="Upload Your Resume"
                placeholder="Select your resume file"
                classNames={{
                  input: "focus:border-bright-sun-400 text-mine-shaft-900",
                }}
              />
              <TextInput
                readOnly={preview}
                variant={preview ? "unstyled" : "default"}
                label={
                  <div>
                    LinkedIn Profile <span className="text-red-500">*</span>
                  </div>
                }
                placeholder="https://linkedin.com/in/yourname"
                classNames={{
                  input: "focus:border-bright-sun-400 text-mine-shaft-900",
                }}
              />
            </div>

            <div>
              <Textarea
                readOnly={preview}
                variant={preview ? "unstyled" : "default"}
                label="Cover Letter (Optional)"
                placeholder="Briefly introduce yourself and your motivation..."
                autosize
                minRows={2}
                maxRows={4}
                classNames={{
                  input: "focus:border-bright-sun-400 text-mine-shaft-900",
                }}
              />
            </div>
          </div>
        </div>

        <Button
          fullWidth
          color="brightSun.4"
          variant="light"
          className="mt-5"
          onClick={handlePreview}
        >
          {preview ? "Hide Preview" : "Preview"}{" "}
          {preview ? <IconEyeOff /> : <IconEye />}
        </Button>

        <div className="flex gap-5 mt-10 justify-end">
          <Button color="brightSun.4" variant="outline">
            Edit <IconEdit size={25} className="pl-2" />
          </Button>
          <Button color="brightSun.4" variant="outline" onClick={handleSec}>
            Submit <IconSend size={25} className="pl-2" />
          </Button>
        </div>
      </div>

      <Notification
        className={`border-bright-sun-400 !fixed top-4 transition duration-500 left-1/2 -translate-x-1/2 z-[5001] w-fit ${
          submit ? "opacity-100" : "opacity-0"
        }`}
        icon={<IconCheck style={{ width: rem(20), height: rem(20) }} />}
        color="brightSun.4 "
        title="Application Submitted!"
        withCloseButton={false}
      >
        Redirecting to Find Jobs in {sec} seconds...
      </Notification>
    </>
  );
}

export default Apply;

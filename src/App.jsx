
import { useState } from "react";
import "./App.css";
import { createTheme, MantineProvider, Slider } from "@mantine/core";
import { Notifications, notifications } from '@mantine/notifications'; // ✅ both needed
import '@mantine/tiptap/styles.css';
import '@mantine/dates/styles.css';
import "@mantine/core/styles.css";
import {Divider}from "@mantine/core"
import "@mantine/carousel/styles.css";
import Footer from './Components/Landingpage/Footer'
import Header from './Components/Header/Header'
import Home from "./Pages/Home";
import Findjob from './Pages/Findjob';
import { Routes, Route } from "react-router-dom";
import '@mantine/notifications/styles.css';
import Findtalent from './Pages/Findtalent'
import Talentprofile from './Components/Findtalents/Talentprofile'
import Postjob from "./Pages/Postjob"
import Jobdescription from './Pages/Jobdescription'
import Company from './Pages/Company'
import Postedjob from './Pages/Postedjob'
import History from './Pages/History'
import Signup from './Pages/Signup'
import Profilemenu from './Components/Header/Profilemenu'
import Applyjob from './Pages/Applyjob'
import Profile from './Pages/Profile'
function App() {
  const theme = createTheme({
    primecolor:'brightSun',
    primeshade:4,
    colors: {
      brightSun: [
        "#fffbeb",
        "#fff3c6",
        "#ffe588",
        "#ffd149",
        "#ffbd20",
        "#f99b07",
        "#dd7302",
        "#b75006",
        "#943c0c",
        "#7a330d",
        "#461902",
      ],
      mineShaft: [
        "#f6f6f6",
        "#e7e7e7",
        "#d1d1d1",
        "#b0b0b0",
        "#888888",
        "#6d6d6d",
        "#5d5d5d",
        "#4f4f4f",
        "#454545",
        "#3d3d3d",
        "#2d2d2d",
      ],
    },
  });

  return (
    <div>
      <MantineProvider  defaultColorScheme="dark" theme={theme}>
         <Notifications position="top-center"/>
        <Header/>
<Divider size="xs"   />
        <Routes>

          <Route path="/findjob" element={<Findjob/>} />
          <Route path="/applyjob" element={<Applyjob/>} />
          <Route path="/postedjob" element={<Postedjob/>} />
          <Route path="/company" element={<Company/>} />
          <Route path="/jobdescription" element={<Jobdescription/>} />
          <Route path="/talentprofile" element={<Talentprofile/>} />
          <Route path="/findtalent" element={<Findtalent/>} />
          <Route path="/postjob" element={<Postjob/>} />
          <Route path="/signup" element={<Signup/>} />
          <Route path="/profilemenu" element={<Profilemenu/>} />
          <Route path="/history" element={<History/>} />
          <Route path="/login" element={<Signup/>} />
          <Route path="/profile" element={<Profile/>} />
          <Route path="*" element={<Home/>} />
        </Routes>
           <Footer/>
      </MantineProvider>
    </div>
  );
}

export default App;
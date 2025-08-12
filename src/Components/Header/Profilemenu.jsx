import { Menu, Button, Text,Avatar } from '@mantine/core';
import {
  IconUserCircle,
  IconLogout,
  IconFileText,
  IconBubbleText,
  IconTrash,
  IconArrowsLeftRight,
  IconMoonFilled,
  IconSunFilled
} from '@tabler/icons-react';
import { Switch } from '@mantine/core';
import { Link } from 'react-router-dom';
import { IconSun, IconMoonStars } from '@tabler/icons-react';
import {useState} from 'react';
const  Profilemenu=()=> {
   const [checked, setChecked] = useState(false);
     const [opened, setOpened] = useState(false);
  return (


   
    <Menu shadow="md" width={200}  trigger="click-hover" openDelay={100} closeDelay={400} opened={opened} onChange={setOpened}>
      <Menu.Target>
        <div className='flex items-center gap-2 cursor-pointer'>

        <div className="text-white hover:text-bright-sun-400 hover:underline transition duration-300">
                Pankaj
              </div>
       <Avatar src="avatar1.png" alt="it's me" />
        </div>
      </Menu.Target>

      <Menu.Dropdown onChange={()=>setOpened(true)}>
        <Menu.Label>Profile</Menu.Label>
        <Link to={'/profile'}>
        <Menu.Item leftSection={<IconUserCircle size={14} />}>
          Profile
        </Menu.Item>
        </Link>
        <Menu.Item leftSection={<IconBubbleText size={14} />}>
          Messages
        </Menu.Item>
        <Menu.Item leftSection={<IconFileText size={14} />}>
          Resume
        </Menu.Item>
        <Menu.Item
          leftSection={<IconSunFilled size={14} />}
          rightSection={
            <Switch
             checked={checked}
      onChange={(event) => setChecked(event.currentTarget.checked)}
      size="md"
      color="dark.4"
      onLabel={<IconSun size={16} stroke={2.5} color="var(--mantine-color-yellow-4)" />}
      offLabel={<IconMoonStars size={16} stroke={2.5} color="var(--mantine-color-blue-6)" />}
    />
          }
        >
          Dark mode
        </Menu.Item>

        <Menu.Divider />


       
        <Menu.Item
          color="red"
          leftSection={<IconLogout size={14} />}
        >
Logout
        </Menu.Item>
      </Menu.Dropdown>
    </Menu>

  );
}

export default Profilemenu;
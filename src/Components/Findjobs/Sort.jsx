import { useState } from 'react';
import { Button, Combobox, useCombobox } from '@mantine/core';
import { IconAdjustmentsAlt } from '@tabler/icons-react';
import {Divider }from '@mantine/core'
const opt = ['Relevance', 'Most Recent', 'Salary(low to high)', 'Salary(high to low)'];

const Sort = () => {
  const [selectedItem, setSelectedItem] = useState('Relevance');
  const combobox = useCombobox({
    onDropdownClose: () => combobox.resetSelectedOption(),
  });
const option = opt.map((item, index) => (
  <div key={item}>
    <Combobox.Option value={item} className="text-xs">
      {item}
    </Combobox.Option>
    {index < opt.length - 1 && <Divider size="xs" />}
  </div>
));


  return (
    <Combobox
      store={combobox}
      width={150}
      color="mineShaft.4"
      position="bottom-start"
      border="brightSun.4"
      
      withArrow
      onOptionSubmit={(val) => {
        setSelectedItem(val);
        combobox.closeDropdown();
      }}
    >
      <Combobox.Target>
        <Button onClick={() => combobox.toggleDropdown()}>

          {selectedItem || 'Pick item'} <IconAdjustmentsAlt className="ml-2 text-bright-sun-400  border-bright-sun-400" />
        </Button>
      </Combobox.Target>

      <Combobox.Dropdown>
        <Combobox.Options>{option}</Combobox.Options>
      </Combobox.Dropdown>
    </Combobox>
  );
};

export default Sort;

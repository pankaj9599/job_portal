import { useState, useEffect } from 'react';
import { Combobox, InputBase, useCombobox,ScrollArea } from '@mantine/core';

const Selectoptions = (props) => {

  const [data, setData] = useState([]);
  const [value, setValue] = useState(null);
  const [search, setSearch] = useState('');

  useEffect(() => {
    setData(props.options || []);
  }, [props.options]);

  const combobox = useCombobox({
    onDropdownClose: () => combobox.resetSelectedOption(),
  });

  const exactOptionMatch = data.some((item) => item === search);

  const options =
    search.trim().length > 0 && !exactOptionMatch
      ? [...data.filter((item) => item.toLowerCase().includes(search.toLowerCase())), `+ Create "${search}"`]
      : data;

  return (
    <div className="flex flex-col gap-1">
      {/* 🔹 Label above input */}
      {props.label && (
        <label className="text-sm font-medium text-white">
          {props.label} <span className="text-red-500">*</span>
        </label>
      )}

      <Combobox
        store={combobox}
        onOptionSubmit={(val) => {
          if (val.startsWith('+ Create')) {
            const newItem = search;
            setData((current) => [...current, newItem]);
            setValue(newItem);
          } else {
            setValue(val);
          }
          setSearch('');
          combobox.closeDropdown();
        }}
      >
        <Combobox.Target>
          <InputBase className='[&_input]:font-medium'
            value={value ?? search}
            onChange={(event) => {
              setSearch(event.currentTarget.value);
              setValue(null);
              combobox.openDropdown();
              combobox.updateSelectedOptionIndex();
            }}
            onClick={() => combobox.openDropdown()}
            placeholder={props.placeholder || "Pick value or create"}
            rightSection={null}
            styles={{
              input: { backgroundColor: 'mineShaft.4', color: 'mineshaft.9' },
            }}
          />
        </Combobox.Target>

        <Combobox.Dropdown>
          <Combobox.Options>
             <ScrollArea.Autosize type="scroll" mah={95}>

            {options.map((item) => (
              <Combobox.Option key={item} value={item}>
                {item}
              </Combobox.Option>
            ))}
             </ScrollArea.Autosize>
          </Combobox.Options>
        </Combobox.Dropdown>
      </Combobox>
    </div>
  );
};

export default Selectoptions;

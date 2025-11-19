import React, { useState } from "react";
import { Autocomplete, Box, TextField, Chip } from "@mui/material";

export interface Option {
  id: string;
  value: string;
  name: string;
}

interface DropdownProps {
  options: Option[];
  label: string;
  width?: string;
  size?: "small" | "medium";
  multiple?: boolean;
  disabled?: boolean;
  onChange: (value: Option[]) => void;
}

export function Dropdown({
  options,
  width = "300px",
  size = "small",
  label,
  onChange,
  multiple = false,
  disabled = false,
}: DropdownProps) {
  const [inputValue, setInputValue] = useState<Option[]>([]);

  const handleChange = (_: any, newValue: Option[]) => {
    setInputValue(newValue);
    onChange(newValue);
  };

  return (
    <Box
      sx={{
        width,
        boxShadow: "1px 1px 22px 2px rgba(97,237,247,0.65)",
        borderRadius: "5px",
      }}
    >
      <Autocomplete
        multiple
        disabled={disabled}
        size={size}
        limitTags={2}
        sx={styles.autocomplete}
        options={options}
        value={inputValue}
        onChange={handleChange}
        filterSelectedOptions
        slotProps={styles.slot}
        getOptionLabel={(option) => option.name}
        renderValue={(value: Option[], getItemProps) =>
          value.map((option: Option, index: number) => (
            <Chip
              size={size}
              variant="outlined"
              label={option.name}
              {...getItemProps({ index })}
              key={option.id}
            />
          ))
        }
        renderInput={(params) => (
          <TextField
            {...params}
            size={size}
            variant="outlined"
            label={label}
            placeholder={label}
            sx={styles.textField}
          />
        )}
      />
    </Box>
  );
}

const styles = {
  slot: {
    popper: {
      sx: {
        zIndex: 1300,
        filter: "drop-shadow(1px 1px 22px 2px rgba(97,237,247,0.25))",
        transition: "filter 0.2s ease-in-out",
      },
    },
    paper: {
      sx: {
        borderRadius: 2,
        boxShadow: "1px 1px 22px 2px rgba(97,237,247,0.25)",
      },
    },
  },
  autocomplete: {
    backgroundColor: "#F5F7FB",
    borderRadius: "5px",
  },
  textField: {
    "& .MuiOutlinedInput-root": {
      backgroundColor: "#f9fbff",
      boxShadow: "0 0 6px rgba(0, 150, 255, 0.15)",
      transition: "box-shadow 0.3s ease-in-out",

      "& fieldset": {
        borderColor: "#c2e0ff",
      },

      "&:hover fieldset": {
        borderColor: "#90caf9",
      },

      "&.Mui-focused fieldset": {
        borderColor: "transparent",
        boxShadow: "0 0 8px rgba(0, 150, 255, 0.3)",
      },
    },
  },
};

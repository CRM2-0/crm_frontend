// import {
//   Autocomplete,
//   Checkbox,
//   CircularProgress,
//   TextField,
// } from "@mui/material";

// /** Searchable controlled select. onChange receives { target: { name, value } }. */
// export default function DropDown({
//   label,
//   name,
//   value,
//   onChange,
//   data = [],
//   options,
//   valueKey = "name",
//   labelKey = "name",
//   multiple = false,
//   disabled = false,
//   loading = false,
//   error = false,
//   validationMessage,
//   helperText,
//   placeholder = "Select an option",
//   showCheckbox = false,
//   itemsToShow,
//   onScroll,
//   size = "small",
//   required = false,
//   isSearch = true,
//   fullWidth = true,
//   sx,
// }) {
//   const availableOptions = options ?? data;
//   const optionValue = (option) =>
//     typeof option === "string" ? option : (option?.[valueKey] ?? "");
//   const optionLabel = (option) => String(option?.[labelKey] ?? option ?? "");
//   const selectedOption = (candidate) =>
//     availableOptions.find((option) => optionValue(option) === candidate) ??
//     null;
//   const selected = multiple
//     ? (Array.isArray(value) ? value : []).map(selectedOption).filter(Boolean)
//     : selectedOption(value);

//   return (
//     <Autocomplete
//       multiple={multiple}
//       disableCloseOnSelect={multiple}
//       options={
//         itemsToShow ? availableOptions.slice(0, itemsToShow) : availableOptions
//       }
//       value={selected}
//       loading={loading}
//       disabled={disabled}
//       fullWidth={fullWidth}
//       size={size}
//       getOptionLabel={optionLabel}
//       isOptionEqualToValue={(option, selectedValue) =>
//         optionValue(option) === optionValue(selectedValue)
//       }
//       onChange={(_, next) =>
//         onChange?.({
//           target: {
//             name,
//             value: multiple
//               ? (next ?? []).map(optionValue)
//               : next
//                 ? optionValue(next)
//                 : "",
//           },
//         })
//       }
//       ListboxProps={{ onScroll }}
//       renderOption={(props, option, state) => (
//         <li {...props} key={String(optionValue(option))}>
//           {showCheckbox && (
//             <Checkbox size="small" checked={state.selected} sx={{ mr: 1 }} />
//           )}
//           {optionLabel(option)}
//         </li>
//       )}
//       renderInput={(params) => (
//         <TextField
//           {...params}
//           label={label}
//           required={required}
//           placeholder={multiple && selected.length ? "" : placeholder}
//           error={Boolean(error)}
//           helperText={validationMessage || helperText}
//           InputProps={{
//             ...params.InputProps,
//             endAdornment: (
//               <>
//                 {loading ? (
//                   <CircularProgress color="inherit" size={18} />
//                 ) : null}
//                 {params.InputProps.endAdornment}
//               </>
//             ),
//           }}
//         />
//       )}
//       sx={sx}
//       openOnFocus={isSearch}
//     />
//   );
// }

import { createElement, isValidElement, useMemo, useState } from "react";
import {
  Box,
  ButtonBase,
  Checkbox,
  CircularProgress,
  FormHelperText,
  InputBase,
  MenuItem,
  MenuList,
  Popover,
} from "@mui/material";

const INK = "#343A46"; // text + icon colour
const BORDER = "#E3E6EC";
const BORDER_HOVER = "#B9C0CC";
const ACCENT = "#4C9ACB"; // focus / open ring
const MUTED = "#667489";

/* ---------------------------------------------------------------
   Icons
   --------------------------------------------------------------- */
const svgProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

/** Default icon (the circle-with-dot "Status" icon). */
export function StatusIcon() {
  return (
    <svg {...svgProps} strokeWidth="2">
      <circle cx="12" cy="12" r="9.5" />
      <circle cx="12" cy="12" r="4.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

const ChevronIcon = ({ open }) => (
  <svg
    {...svgProps}
    width="14"
    height="14"
    strokeWidth="2.4"
    style={{
      flex: "none",
      transition: "transform .2s ease",
      transform: open ? "rotate(180deg)" : "none",
    }}
  >
    <path d="m6 9 6 6 6-6" />
  </svg>
);

const SearchIcon = () => (
  <svg {...svgProps} width="16" height="16" strokeWidth="2">
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>
);

const CheckIcon = () => (
  <svg
    {...svgProps}
    width="16"
    height="16"
    strokeWidth="2.4"
    style={{ flex: "none" }}
  >
    <path d="m5 12 5 5 9-10" />
  </svg>
);

function IconSlot({ icon, size }) {
  if (!icon) return null;

  let content;
  if (typeof icon === "string") {
    content = (
      <span
        style={{
          display: "block",
          width: "100%",
          height: "100%",
          backgroundColor: "currentColor",
          WebkitMask: `url(${icon}) center / contain no-repeat`,
          mask: `url(${icon}) center / contain no-repeat`,
        }}
      />
    );
  } else if (isValidElement(icon)) {
    content = icon;
  } else {
    content = createElement(icon);
  }

  return (
    <Box
      component="span"
      aria-hidden="true"
      sx={{
        flex: "none",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: size,
        height: size,
        fontSize: size,
        "& > svg, & > img": { width: "100%", height: "100%" },
      }}
    >
      {content}
    </Box>
  );
}

export default function DropDown({
  label,
  name,
  value,
  onChange,
  data = [],
  options,
  valueKey = "name",
  labelKey = "name",
  multiple = false,
  disabled = false,
  loading = false,
  error = false,
  validationMessage,
  helperText,
  placeholder = "Search",
  noOptionsText = "No options",
  showCheckbox = false,
  itemsToShow,
  onScroll,
  size = "medium",
  required = false,
  isSearch = true,
  fullWidth = false,
  icon,
  iconSize = 22,
  sx,
}) {
  const [anchorEl, setAnchorEl] = useState(null);
  const [query, setQuery] = useState("");
  const open = Boolean(anchorEl);
  const height = 40;

  const availableOptions = options ?? data;
  const optionValue = (option) =>
    typeof option === "string" ? option : (option?.[valueKey] ?? "");
  const optionLabel = (option) => String(option?.[labelKey] ?? option ?? "");

  /* ---------- selection ---------- */
  const selectedValues = multiple
    ? Array.isArray(value)
      ? value
      : []
    : value !== "" && value != null
      ? [value]
      : [];

  const selectedOptions = selectedValues
    .map((v) => availableOptions.find((o) => optionValue(o) === v))
    .filter(Boolean);

  const hasValue = selectedOptions.length > 0;

  const buttonText = !hasValue
    ? label
    : multiple && selectedOptions.length > 1
      ? `${label} (${selectedOptions.length})`
      : optionLabel(selectedOptions[0]);

  /* ---------- list ---------- */
  const visibleOptions = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = q
      ? availableOptions.filter((o) => optionLabel(o).toLowerCase().includes(q))
      : availableOptions;
    return itemsToShow ? filtered.slice(0, itemsToShow) : filtered;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [availableOptions, query, itemsToShow, labelKey]);

  const emit = (next) => onChange?.({ target: { name, value: next } });

  const close = () => setAnchorEl(null);

  const pick = (option) => {
    const v = optionValue(option);
    if (multiple) {
      emit(
        selectedValues.includes(v)
          ? selectedValues.filter((x) => x !== v)
          : [...selectedValues, v],
      );
    } else {
      emit(v);
      close();
    }
  };

  const clear = () => emit(multiple ? [] : "");

  const focusFirstItem = (e) => {
    if (e.key !== "ArrowDown") return;
    e.preventDefault();
    e.currentTarget
      .closest("[data-dd-popup]")
      ?.querySelector('[role="menuitem"]')
      ?.focus();
  };

  const showError = Boolean(error);
  const message = validationMessage || helperText;

  return (
    <Box
      sx={{
        display: fullWidth ? "flex" : "inline-flex",
        flexDirection: "column",
        width: fullWidth ? "100%" : "auto",
        ...sx,
      }}
    >
      {/* ------------------- the button ------------------- */}
      <ButtonBase
        type="button"
        disabled={disabled}
        onClick={(e) => {
          setQuery("");
          setAnchorEl(e.currentTarget);
        }}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={hasValue ? `${label}: ${buttonText}` : label}
        disableRipple
        sx={{
          height,
          gap: "10px",
          px: "16px",
          width: "100%",
          justifyContent: "flex-start",
          borderRadius: "6px",
          bgcolor: "#fff",
          color: INK,
          border: "1.5px solid",
          borderColor: showError ? "error.main" : open ? ACCENT : BORDER,
          boxShadow: open ? `0 0 0 3px ${ACCENT}33` : "none",
          fontFamily: "Inter, sans-serif",
          fontSize: 14,
          fontWeight: 500,
          lineHeight: 1,
          whiteSpace: "nowrap",
          transition:
            "border-color .15s, box-shadow .15s, background-color .15s",
          "&:hover": {
            borderColor: showError
              ? "error.main"
              : open
                ? ACCENT
                : BORDER_HOVER,
            bgcolor: "#FAFBFC",
          },
          "&.Mui-focusVisible": { boxShadow: `0 0 0 3px ${ACCENT}55` },
          "&.Mui-disabled": { opacity: 0.55, cursor: "not-allowed" },
        }}
      >
        {/* <IconSlot icon={icon} size={iconSize} /> */}
        {icon && <img src={icon} className="w-5 h-5 text-body_txt" />}
        <Box
          component="span"
          sx={{
            flex: 1,
            textAlign: "left",
            pr: "8px",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {buttonText}
          {required && !hasValue ? (
            <Box component="span" sx={{ color: "error.main", ml: "4px" }}>
              *
            </Box>
          ) : null}
        </Box>
        {loading ? (
          <CircularProgress size={14} thickness={5} sx={{ color: "inherit" }} />
        ) : (
          <ChevronIcon open={open} />
        )}
      </ButtonBase>

      {message ? (
        <FormHelperText error={showError} sx={{ mx: "4px", mt: "4px" }}>
          {message}
        </FormHelperText>
      ) : null}

      {/* ------------------- the popup ------------------- */}
      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={close}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
        transformOrigin={{ vertical: "top", horizontal: "left" }}
        sx={{
          "& .MuiPopover-paper": {
            mt: "6px",
            minWidth: Math.max(anchorEl?.offsetWidth ?? 0, 230),
            borderRadius: "12px",
            border: `1px solid ${BORDER}`,
            boxShadow: "0 12px 32px rgba(38,52,69,0.16)",
            overflow: "hidden",
          },
        }}
      >
        <div data-dd-popup>
          {isSearch && (
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                px: "14px",
                height: 44,
                borderBottom: `1px solid ${BORDER}`,
                color: MUTED,
              }}
            >
              <SearchIcon />
              <InputBase
                autoFocus
                fullWidth
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={focusFirstItem}
                placeholder={placeholder}
                inputProps={{ "aria-label": "Search options" }}
                sx={{ fontSize: 14, color: INK }}
              />
            </Box>
          )}

          {/* {hasValue && (
            <Box
              sx={{
                display: "flex",
                justifyContent: "flex-end",
                px: "10px",
                pt: "6px",
              }}
            >
              <ButtonBase
                onClick={clear}
                sx={{
                  fontSize: 12.5,
                  fontWeight: 600,
                  color: ACCENT,
                  px: "6px",
                  py: "2px",
                  borderRadius: "6px",
                  "&:hover": { bgcolor: "#EEF3F8" },
                }}
              >
                Clear
              </ButtonBase>
            </Box>
          )} */}

          <Box sx={{ maxHeight: 264, overflowY: "auto" }} onScroll={onScroll}>
            <MenuList autoFocusItem={open && !isSearch} sx={{ p: "6px" }}>
              {visibleOptions.map((option) => {
                const v = optionValue(option);
                const selected = selectedValues.includes(v);
                return (
                  <MenuItem
                    key={String(v)}
                    selected={selected}
                    onClick={() => pick(option)}
                    sx={{
                      gap: "10px",
                      minHeight: 38,
                      borderRadius: "8px",
                      fontSize: 14,
                      color: INK,
                      fontWeight: selected ? 600 : 400,
                      "&:hover": { bgcolor: "#F4F6F9" },
                      "&.Mui-selected": { bgcolor: "#EEF3F8" },
                      "&.Mui-selected:hover": { bgcolor: "#E6EDF5" },
                    }}
                  >
                    {showCheckbox && (
                      <Checkbox
                        size="small"
                        checked={selected}
                        disableRipple
                        tabIndex={-1}
                        sx={{ p: 0 }}
                      />
                    )}
                    <Box
                      component="span"
                      sx={{
                        flex: 1,
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      {optionLabel(option)}
                    </Box>
                    {selected && !showCheckbox ? <CheckIcon /> : null}
                  </MenuItem>
                );
              })}

              {!visibleOptions.length && !loading && (
                <Box
                  sx={{ px: "12px", py: "14px", fontSize: 13.5, color: MUTED }}
                >
                  {noOptionsText}
                </Box>
              )}
              {loading && (
                <Box
                  sx={{ display: "flex", justifyContent: "center", py: "12px" }}
                >
                  <CircularProgress size={18} />
                </Box>
              )}
            </MenuList>
          </Box>
        </div>
      </Popover>
    </Box>
  );
}

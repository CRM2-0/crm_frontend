// import { useState } from "react";
// import { Box, ButtonBase, FormHelperText } from "@mui/material";
// import { DatePicker } from "@mui/x-date-pickers/DatePicker";
// import dayjs from "dayjs";

// const INK = "#343A46"; // icon + text colour
// const BORDER = "#E3E6EC";
// const BORDER_HOVER = "#B9C0CC";
// const ACCENT = "#4C9ACB"; // focus / open ring

// const asDayjs = (value) => {
//   if (!value) return null;
//   const parsed = dayjs(value);
//   return parsed.isValid() ? parsed : null;
// };

// /* ---------- icons ---------- */
// function CalendarDotsIcon({ size = 22 }) {
//   return (
//     <svg
//       width={size}
//       height={size}
//       viewBox="0 0 24 24"
//       fill="none"
//       stroke="currentColor"
//       strokeWidth="1.8"
//       strokeLinecap="round"
//       strokeLinejoin="round"
//       aria-hidden="true"
//     >
//       <rect x="3.5" y="5" width="17" height="15.5" rx="3.5" />
//       <path d="M8 3v3.5M16 3v3.5M3.5 10h17" />
//       <g fill="currentColor" stroke="none">
//         <circle cx="8" cy="13.8" r="1.1" />
//         <circle cx="12" cy="13.8" r="1.1" />
//         <circle cx="16" cy="13.8" r="1.1" />
//         <circle cx="8" cy="17.2" r="1.1" />
//         <circle cx="12" cy="17.2" r="1.1" />
//         <circle cx="16" cy="17.2" r="1.1" />
//       </g>
//     </svg>
//   );
// }

// function ChevronIcon({ open }) {
//   return (
//     <svg
//       width="14"
//       height="14"
//       viewBox="0 0 24 24"
//       fill="none"
//       stroke="currentColor"
//       strokeWidth="2.4"
//       strokeLinecap="round"
//       strokeLinejoin="round"
//       aria-hidden="true"
//       style={{
//         transition: "transform .2s ease",
//         transform: open ? "rotate(180deg)" : "none",
//       }}
//     >
//       <path d="m6 9 6 6 6-6" />
//     </svg>
//   );
// }

// function DateButton({
//   name,
//   label,
//   value, // dayjs | null
//   onChange, // (dayjs | null) => void
//   disabled,
//   minDate,
//   maxDate,
//   views,
//   format,
//   shouldDisableYear,
//   hasError,
//   helperText,
//   size,
//   sx,
// }) {
//   const [open, setOpen] = useState(false);
//   const height = size === "small" ? 40 : 46;
//   const hasValue = Boolean(value);

//   return (
//     <Box sx={{ display: "inline-flex", flexDirection: "column", ...sx }}>
//       <Box sx={{ position: "relative", display: "inline-flex" }}>
//         <ButtonBase
//           type="button"
//           disabled={disabled}
//           onClick={() => setOpen((o) => !o)}
//           aria-haspopup="dialog"
//           aria-expanded={open}
//           aria-label={hasValue ? `${label}: ${value.format(format)}` : label}
//           disableRipple
//           sx={{
//             height,
//             gap: "10px",
//             px: "16px",
//             width: "100%",
//             justifyContent: "flex-start",
//             borderRadius: "6px",
//             bgcolor: "#fff",
//             color: INK,
//             border: "1.5px solid",
//             borderColor: hasError ? "error.main" : open ? ACCENT : BORDER,
//             boxShadow: open ? `0 0 0 3px ${ACCENT}33` : "none",
//             fontFamily: "Inter, sans-serif",
//             fontSize: 14,
//             fontWeight: 500,
//             lineHeight: 1,
//             whiteSpace: "nowrap",
//             transition:
//               "border-color .15s, box-shadow .15s, background-color .15s",
//             "&:hover": {
//               borderColor: hasError
//                 ? "error.main"
//                 : open
//                   ? ACCENT
//                   : BORDER_HOVER,
//               bgcolor: "#FAFBFC",
//             },
//             "&.Mui-focusVisible": { boxShadow: `0 0 0 3px ${ACCENT}55` },
//             "&.Mui-disabled": { opacity: 0.55, cursor: "not-allowed" },
//           }}
//         >
//           <CalendarDotsIcon />
//           <Box component="span" sx={{ flex: 1, textAlign: "left", pr: "8px" }}>
//             {hasValue ? value.format(format) : label}
//           </Box>
//           <ChevronIcon open={open} />
//         </ButtonBase>

//         {/* the real picker – invisible, only provides the calendar popup */}
//         <DatePicker
//           name={name}
//           value={value}
//           onChange={onChange}
//           open={open}
//           onOpen={() => setOpen(true)}
//           onClose={() => setOpen(false)}
//           disabled={disabled}
//           minDate={minDate}
//           maxDate={maxDate}
//           views={views}
//           format={format}
//           shouldDisableYear={shouldDisableYear}
//           slotProps={{
//             textField: {
//               inputProps: { tabIndex: -1, "aria-hidden": true },
//             },
//             popper: { placement: "bottom-start" },
//           }}
//           sx={{
//             position: "absolute",
//             inset: 0,
//             width: "100%",
//             opacity: 0,
//             pointerEvents: "none",
//           }}
//         />
//       </Box>

//       {helperText ? (
//         <FormHelperText error={hasError} sx={{ mx: "4px", mt: "4px" }}>
//           {helperText}
//         </FormHelperText>
//       ) : null}
//     </Box>
//   );
// }

// /** Date picker that emits a stable date-only value and supports controlled ranges. */
// export default function DateComponent({
//   name,
//   value,
//   onChange,
//   label = "From",
//   disabled = false,
//   disablePreviousYears = false,
//   minDate,
//   maxDate,
//   views,
//   format = "DD-MM-YYYY",
//   isRangeFilter = false,
//   startDate,
//   endDate,
//   onRangeChange,
//   startDateLabel = "From",
//   endDateLabel = "To",
//   borderError = false,
//   error = false,
//   helperText,
//   outputFormat = "YYYY-MM-DD",
//   size = "medium",
//   sx,
// }) {
//   const min = asDayjs(minDate);
//   const max = asDayjs(maxDate);
//   const today = dayjs().startOf("year");
//   const hasError = Boolean(error || borderError);

//   const shouldDisableYear = disablePreviousYears
//     ? (date) => date.year() < today.year()
//     : undefined;

//   const toOutput = (date) =>
//     date?.isValid() ? date.format(outputFormat) : null;

//   const common = {
//     disabled,
//     views,
//     format,
//     shouldDisableYear,
//     hasError,
//     size,
//   };

//   /* ---------- range: [ From ] [ To ] ---------- */
//   if (isRangeFilter) {
//     const start = asDayjs(startDate);
//     const end = asDayjs(endDate);
//     const emitRange = (key, date) => {
//       const nextStart =
//         key === "startDate" ? toOutput(date) : startDate || null;
//       const nextEnd = key === "endDate" ? toOutput(date) : endDate || null;
//       onRangeChange?.({ startDate: nextStart, endDate: nextEnd });
//     };

//     return (
//       <div className="flex flex-wrap items-start gap-3">
//         <DateButton
//           {...common}
//           label={startDateLabel}
//           value={start}
//           onChange={(date) => emitRange("startDate", date)}
//           minDate={min}
//           maxDate={end ?? max}
//           helperText={helperText}
//           sx={sx}
//         />
//         <DateButton
//           {...common}
//           label={endDateLabel}
//           value={end}
//           onChange={(date) => emitRange("endDate", date)}
//           minDate={start ?? min}
//           maxDate={max}
//           sx={sx}
//         />
//       </div>
//     );
//   }

//   /* ---------- single ---------- */
//   return (
//     <DateButton
//       {...common}
//       name={name}
//       label={label}
//       value={asDayjs(value)}
//       onChange={(date) =>
//         onChange?.({ target: { name, value: toOutput(date) } })
//       }
//       minDate={min}
//       maxDate={max}
//       helperText={helperText}
//       sx={sx}
//     />
//   );
// }

import { useId, useState } from "react";
import { Box, ButtonBase, FormHelperText } from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import dayjs from "dayjs";

const INK = "#343A46"; // icon + text colour
const LABEL_INK = "#2B3340"; // title above the field (same as InputComponent)
const PLACEHOLDER = "#8C95A6"; // disabled title colour
const BORDER = "#E3E6EC";
const BORDER_HOVER = "#B9C0CC";
const ACCENT = "#4C9ACB"; // focus / open ring

// style of the optional title above a field
const titleSx = (disabled) => ({
  mb: "8px",
  fontFamily: "Inter, sans-serif",
  fontSize: 14,
  fontWeight: 600,
  lineHeight: 1.3,
  color: disabled ? PLACEHOLDER : LABEL_INK,
});

const asDayjs = (value) => {
  if (!value) return null;
  const parsed = dayjs(value);
  return parsed.isValid() ? parsed : null;
};

/* ---------- icons ---------- */
function CalendarDotsIcon({ size = 22 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3.5" y="5" width="17" height="15.5" rx="3.5" />
      <path d="M8 3v3.5M16 3v3.5M3.5 10h17" />
      <g fill="currentColor" stroke="none">
        <circle cx="8" cy="13.8" r="1.1" />
        <circle cx="12" cy="13.8" r="1.1" />
        <circle cx="16" cy="13.8" r="1.1" />
        <circle cx="8" cy="17.2" r="1.1" />
        <circle cx="12" cy="17.2" r="1.1" />
        <circle cx="16" cy="17.2" r="1.1" />
      </g>
    </svg>
  );
}

function ChevronIcon({ open }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{
        transition: "transform .2s ease",
        transform: open ? "rotate(180deg)" : "none",
      }}
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

/**
 * One date field:   [ 📅  From  ⌄ ]
 * `title` (optional) is shown above the button, `label` is the text inside it.
 * The MUI DatePicker only provides the calendar popup (its own text field is
 * hidden and sits exactly under the button).
 */
function DateButton({
  name,
  title,
  label,
  required,
  value, // dayjs | null
  onChange, // (dayjs | null) => void
  disabled,
  minDate,
  maxDate,
  views,
  format,
  shouldDisableYear,
  hasError,
  helperText,
  size,
  sx,
}) {
  const [open, setOpen] = useState(false);
  const buttonId = useId();
  const height = size === "small" ? 40 : 46;
  const hasValue = Boolean(value);

  return (
    <Box sx={{ display: "inline-flex", flexDirection: "column", ...sx }}>
      {/* ------------------- title (above the button) ------------------- */}
      {title ? (
        <Box component="label" htmlFor={buttonId} sx={titleSx(disabled)}>
          {title}
          {required ? (
            <Box component="span" sx={{ color: "error.main", ml: "3px" }}>
              *
            </Box>
          ) : null}
        </Box>
      ) : null}

      <Box sx={{ position: "relative", display: "inline-flex" }}>
        <ButtonBase
          id={buttonId}
          type="button"
          disabled={disabled}
          onClick={() => setOpen((o) => !o)}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-label={hasValue ? `${label}: ${value.format(format)}` : label}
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
            borderColor: hasError ? "error.main" : open ? ACCENT : BORDER,
            boxShadow: open ? `0 0 0 3px ${ACCENT}33` : "none",
            fontFamily: "Inter, sans-serif",
            fontSize: 14,
            fontWeight: 500,
            lineHeight: 1,
            whiteSpace: "nowrap",
            transition:
              "border-color .15s, box-shadow .15s, background-color .15s",
            "&:hover": {
              borderColor: hasError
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
          <CalendarDotsIcon />
          <Box component="span" sx={{ flex: 1, textAlign: "left", pr: "8px" }}>
            {hasValue ? value.format(format) : label}
            {required && !title && !hasValue ? (
              <Box component="span" sx={{ color: "error.main", ml: "4px" }}>
                *
              </Box>
            ) : null}
          </Box>
          <ChevronIcon open={open} />
        </ButtonBase>

        {/* the real picker – invisible, only provides the calendar popup */}
        <DatePicker
          name={name}
          value={value}
          onChange={onChange}
          open={open}
          onOpen={() => setOpen(true)}
          onClose={() => setOpen(false)}
          disabled={disabled}
          minDate={minDate}
          maxDate={maxDate}
          views={views}
          format={format}
          shouldDisableYear={shouldDisableYear}
          slotProps={{
            textField: {
              inputProps: { tabIndex: -1, "aria-hidden": true },
            },
            popper: { placement: "bottom-start" },
          }}
          sx={{
            position: "absolute",
            inset: 0,
            width: "100%",
            opacity: 0,
            pointerEvents: "none",
          }}
        />
      </Box>

      {helperText ? (
        <FormHelperText error={hasError} sx={{ mx: "4px", mt: "4px" }}>
          {helperText}
        </FormHelperText>
      ) : null}
    </Box>
  );
}

/**
 * Date picker that emits a stable date-only value and supports controlled ranges.
 *   title – OPTIONAL text shown above the field (above both fields in range mode)
 *   label – text inside the button while no date is picked
 *   range – startDateLabel / endDateLabel are the texts inside the two buttons
 */
export default function DateComponent({
  name,
  value,
  onChange,
  title,
  label = "From",
  required = false,
  disabled = false,
  disablePreviousYears = false,
  minDate,
  maxDate,
  views,
  format = "DD-MM-YYYY",
  isRangeFilter = false,
  startDate,
  endDate,
  onRangeChange,
  startDateLabel = "From",
  endDateLabel = "To",
  borderError = false,
  error = false,
  helperText,
  outputFormat = "YYYY-MM-DD",
  size = "medium",
  sx,
}) {
  const min = asDayjs(minDate);
  const max = asDayjs(maxDate);
  const today = dayjs().startOf("year");
  const hasError = Boolean(error || borderError);

  const shouldDisableYear = disablePreviousYears
    ? (date) => date.year() < today.year()
    : undefined;

  const toOutput = (date) =>
    date?.isValid() ? date.format(outputFormat) : null;

  const common = {
    required,
    disabled,
    views,
    format,
    shouldDisableYear,
    hasError,
    size,
  };

  /* ---------- range: From [ ... ]   To [ ... ] ---------- */
  if (isRangeFilter) {
    const start = asDayjs(startDate);
    const end = asDayjs(endDate);
    const emitRange = (key, date) => {
      const nextStart =
        key === "startDate" ? toOutput(date) : startDate || null;
      const nextEnd = key === "endDate" ? toOutput(date) : endDate || null;
      onRangeChange?.({ startDate: nextStart, endDate: nextEnd });
    };

    return (
      <div>
        {title ? (
          <Box sx={titleSx(disabled)}>
            {title}
            {required ? (
              <Box component="span" sx={{ color: "error.main", ml: "3px" }}>
                *
              </Box>
            ) : null}
          </Box>
        ) : null}
        <div className="flex flex-wrap items-start gap-3">
          <DateButton
            {...common}
            required={false}
            label={startDateLabel}
            value={start}
            onChange={(date) => emitRange("startDate", date)}
            minDate={min}
            maxDate={end ?? max}
            helperText={helperText}
            sx={sx}
          />
          <DateButton
            {...common}
            required={false}
            label={endDateLabel}
            value={end}
            onChange={(date) => emitRange("endDate", date)}
            minDate={start ?? min}
            maxDate={max}
            sx={sx}
          />
        </div>
      </div>
    );
  }

  /* ---------- single ---------- */
  return (
    <DateButton
      {...common}
      name={name}
      title={title}
      label={label}
      value={asDayjs(value)}
      onChange={(date) =>
        onChange?.({ target: { name, value: toOutput(date) } })
      }
      minDate={min}
      maxDate={max}
      helperText={helperText}
      sx={sx}
    />
  );
}

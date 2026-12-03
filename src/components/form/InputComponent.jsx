// import { useState } from "react";
// import { IconButton, InputAdornment, TextField, Tooltip } from "@mui/material";
// import VisibilityRoundedIcon from "@mui/icons-material/VisibilityRounded";
// import VisibilityOffRoundedIcon from "@mui/icons-material/VisibilityOffRounded";

// function formatValue(
//   value,
//   { number, capital, letter, pan, adhar, percent, numericspl, isSplLetter },
// ) {
//   let next = String(value ?? "");
//   if (number || adhar) next = next.replace(/\D/g, "");
//   if (adhar) next = next.slice(0, 12).replace(/(\d{4})(?=\d)/g, "$1 ");
//   if (pan)
//     next = next
//       .replace(/[^a-z\d]/gi, "")
//       .toUpperCase()
//       .slice(0, 10);
//   if (percent) next = next.replace(/[^\d.]/g, "").replace(/(\..*)\./g, "$1");
//   if (numericspl) next = next.replace(/[^\d/\\-]/g, "");
//   if (letter) next = next.replace(/[^a-z\s.,'-]/gi, "");
//   if (isSplLetter) next = next.replace(/[^a-z\s&]/gi, "");
//   if (capital && next) next = next.charAt(0).toUpperCase() + next.slice(1);
//   return next;
// }

// const inputStyles = {
//   color: "#343A46",
//   bgcolor: "#fff",
//   border: "1.5px solid",
//   borderRadius: "6px",
//   borderColor: "#E3E6EC",
//   boxShadow: "0px 2px 8px 0px rgba(0, 0, 0, 0.06)",
//   fontFamily: "Inter, sans-serif",
//   fontSize: 14,
//   fontWeight: 500,
//   lineHeight: 1,
// };

// /** Controlled MUI input with optional, opt-in formatting helpers. */
// export default function InputComponent({
//   label,
//   name,
//   value,
//   onChange,
//   error = false,
//   required = false,
//   placeholder,
//   type = "text",
//   password = false,
//   size = "small",
//   capital = false,
//   email = false,
//   number = false,
//   letter = false,
//   maxLength,
//   minLength,
//   percent = false,
//   pan = false,
//   adhar = false,
//   test_id,
//   numericspl = false,
//   isSplLetter = false,
//   range,
//   multiline = false,
//   disabled = false,
//   helperText,
//   errorMessage,
//   prefix,
//   prefixEnd,
//   inputProps = {},
//   style: inputStyle,
//   sx,
//   onKeyPress,
//   onClick,
//   autoComplete,
//   rows = 4,
//   fullWidth = true,
//   ...textFieldProps
// }) {
//   const [showPassword, setShowPassword] = useState(false);
//   const [localError, setLocalError] = useState("");
//   const isPassword = password || type === "password";

//   const handleChange = (event) => {
//     const nextValue = formatValue(event.target.value, {
//       number,
//       capital,
//       letter,
//       pan,
//       adhar,
//       percent,
//       numericspl,
//       isSplLetter,
//     });
//     const cappedValue =
//       maxLength && !adhar && !pan ? nextValue.slice(0, maxLength) : nextValue;
//     let validation = "";
//     if (minLength && cappedValue.length > 0 && cappedValue.length < minLength)
//       validation = `Enter at least ${minLength} characters.`;
//     if (email && cappedValue && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cappedValue))
//       validation = "Enter a valid email address.";
//     if (
//       pan &&
//       cappedValue.length > 0 &&
//       !/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(cappedValue)
//     )
//       validation =
//         cappedValue.length < 10
//           ? "PAN must contain 10 characters."
//           : "Enter a valid PAN number.";
//     if (
//       adhar &&
//       cappedValue.replace(/\s/g, "").length > 0 &&
//       cappedValue.replace(/\s/g, "").length < 12
//     )
//       validation = "Aadhaar must contain 12 digits.";
//     if (
//       Array.isArray(range) &&
//       range.length === 2 &&
//       cappedValue.length > 0 &&
//       (cappedValue.length < range[0] || cappedValue.length > range[1])
//     )
//       validation = `Enter between ${range[0]} and ${range[1]} characters.`;
//     setLocalError(validation);
//     onChange?.({ target: { name, value: cappedValue } });
//   };

//   return (
//     <TextField
//       {...textFieldProps}
//       sx={{ ...inputStyles, ...sx }}
//       fullWidth={fullWidth}
//       name={name}
//       label={label}
//       value={value ?? ""}
//       onChange={handleChange}
//       onClick={onClick}
//       onKeyDown={onKeyPress}
//       placeholder={placeholder}
//       type={
//         isPassword
//           ? showPassword
//             ? "text"
//             : "password"
//           : email && type === "text"
//             ? "email"
//             : type
//       }
//       required={required}
//       disabled={disabled}
//       multiline={multiline}
//       rows={multiline ? rows : undefined}
//       size={size}
//       autoComplete={
//         autoComplete ?? (isPassword ? "current-password" : undefined)
//       }
//       error={Boolean(error || localError)}
//       helperText={
//         errorMessage ||
//         (typeof error === "string" ? error : "") ||
//         localError ||
//         helperText
//       }
//       inputProps={{
//         ...inputProps,
//         "data-testid": test_id ?? inputProps["data-testid"],
//         maxLength: adhar ? 14 : pan ? 10 : (maxLength ?? inputProps.maxLength),
//       }}
//       InputProps={{
//         startAdornment: prefix ? (
//           <InputAdornment position="start">{prefix}</InputAdornment>
//         ) : undefined,
//         endAdornment: (
//           <>
//             {prefixEnd && (
//               <InputAdornment position="end">{prefixEnd}</InputAdornment>
//             )}
//             {isPassword && (
//               <InputAdornment position="end">
//                 <Tooltip
//                   title={showPassword ? "Hide password" : "Show password"}
//                 >
//                   <IconButton
//                     edge="end"
//                     aria-label={
//                       showPassword ? "Hide password" : "Show password"
//                     }
//                     onClick={() => setShowPassword((visible) => !visible)}
//                     onMouseDown={(event) => event.preventDefault()}
//                     size="small"
//                   >
//                     {showPassword ? (
//                       <VisibilityOffRoundedIcon />
//                     ) : (
//                       <VisibilityRoundedIcon />
//                     )}
//                   </IconButton>
//                 </Tooltip>
//               </InputAdornment>
//             )}
//           </>
//         ),
//       }}
//     />
//   );
// }

import { useId, useState } from "react";
import {
  Box,
  FormLabel,
  IconButton,
  InputAdornment,
  TextField,
  Tooltip,
} from "@mui/material";
import VisibilityRoundedIcon from "@mui/icons-material/VisibilityRounded";
import VisibilityOffRoundedIcon from "@mui/icons-material/VisibilityOffRounded";

function formatValue(
  value,
  { number, capital, letter, pan, adhar, percent, numericspl, isSplLetter },
) {
  let next = String(value ?? "");
  if (number || adhar) next = next.replace(/\D/g, "");
  if (adhar) next = next.slice(0, 12).replace(/(\d{4})(?=\d)/g, "$1 ");
  if (pan)
    next = next
      .replace(/[^a-z\d]/gi, "")
      .toUpperCase()
      .slice(0, 10);
  if (percent) next = next.replace(/[^\d.]/g, "").replace(/(\..*)\./g, "$1");
  if (numericspl) next = next.replace(/[^\d/\\-]/g, "");
  if (letter) next = next.replace(/[^a-z\s.,'-]/gi, "");
  if (isSplLetter) next = next.replace(/[^a-z\s&]/gi, "");
  if (capital && next) next = next.charAt(0).toUpperCase() + next.slice(1);
  return next;
}

/* ---------------- design tokens ---------------- */
const INK = "#343A46"; // label text
const TEXT = "#343A46"; // typed text
const PLACEHOLDER = "#8C95A6";
const BORDER = "#E3E6EC";
const BORDER_HOVER = "#B9C0CC";
const ACCENT = "#4C9ACB"; // focus colour
const HEIGHT = { small: 40, medium: 50 }; // single-line field height (px)

const fieldStyles = (size, multiline) => ({
  "& .MuiOutlinedInput-root": {
    minHeight: multiline ? undefined : (HEIGHT[size] ?? HEIGHT.small),
    bgcolor: "#fff",
    borderRadius: "6px",
    color: TEXT,
    fontFamily: "Inter, system-ui, sans-serif",
    fontSize: 14,
    fontWeight: 500,
    lineHeight: 1.4,
    boxShadow: "0 1px 4px rgba(16, 24, 40, 0.06)",
    transition: "box-shadow .15s ease, background-color .15s ease",
    "& fieldset": {
      borderColor: BORDER,
      borderWidth: 1.5,
      transition: "border-color .15s ease",
    },
    "&:hover fieldset": { borderColor: BORDER_HOVER },
    "&.Mui-focused": { boxShadow: `0 0 0 3px ${ACCENT}2E` },
    "&.Mui-focused fieldset": { borderColor: ACCENT, borderWidth: 1 },
    "&.Mui-error fieldset": { borderColor: "error.main" },
    "&.Mui-error.Mui-focused": { boxShadow: "0 0 0 3px rgba(211,47,47,0.18)" },
    "&.Mui-disabled": { bgcolor: "#F5F6F8", boxShadow: "none" },
  },
  "& .MuiOutlinedInput-input": {
    px: "16px",
    py: multiline ? "12px" : 0,
    "&::placeholder": { color: PLACEHOLDER, opacity: 1, fontWeight: 400 },
  },
  "& .MuiOutlinedInput-root.MuiInputBase-multiline": { p: 0 },
  "& .MuiInputAdornment-root": { color: "#667489" },
  "& .MuiInputAdornment-positionStart": { ml: "14px", mr: 0 },
  "& .MuiInputAdornment-positionEnd": { mr: "8px" },
  "& .MuiFormHelperText-root": {
    mx: "2px",
    mt: "6px",
    fontSize: 12.5,
    fontFamily: "Inter, system-ui, sans-serif",
  },
});

/**
 * Controlled MUI input with optional, opt-in formatting helpers.
 * Design: the label sits ABOVE the field; the field is a white rounded box
 * with a soft border and shadow.
 */
export default function InputComponent({
  label,
  name,
  value,
  onChange,
  error = false,
  required = false,
  placeholder,
  type = "text",
  password = false,
  size = "small",
  capital = false,
  email = false,
  number = false,
  letter = false,
  maxLength,
  minLength,
  percent = false,
  pan = false,
  adhar = false,
  test_id,
  numericspl = false,
  isSplLetter = false,
  range,
  multiline = false,
  disabled = false,
  helperText,
  errorMessage,
  prefix,
  prefixEnd,
  inputProps = {},
  style: inputStyle,
  sx,
  onKeyPress,
  onClick,
  autoComplete,
  rows = 4,
  fullWidth = true,
  ...textFieldProps
}) {
  const [showPassword, setShowPassword] = useState(false);
  const [localError, setLocalError] = useState("");
  const isPassword = password || type === "password";
  const autoId = useId();
  const id = textFieldProps.id ?? autoId;
  const hasError = Boolean(error || localError);

  const handleChange = (event) => {
    const nextValue = formatValue(event.target.value, {
      number,
      capital,
      letter,
      pan,
      adhar,
      percent,
      numericspl,
      isSplLetter,
    });
    const cappedValue =
      maxLength && !adhar && !pan ? nextValue.slice(0, maxLength) : nextValue;
    let validation = "";
    if (minLength && cappedValue.length > 0 && cappedValue.length < minLength)
      validation = `Enter at least ${minLength} characters.`;
    if (email && cappedValue && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cappedValue))
      validation = "Enter a valid email address.";
    if (
      pan &&
      cappedValue.length > 0 &&
      !/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(cappedValue)
    )
      validation =
        cappedValue.length < 10
          ? "PAN must contain 10 characters."
          : "Enter a valid PAN number.";
    if (
      adhar &&
      cappedValue.replace(/\s/g, "").length > 0 &&
      cappedValue.replace(/\s/g, "").length < 12
    )
      validation = "Aadhaar must contain 12 digits.";
    if (
      Array.isArray(range) &&
      range.length === 2 &&
      cappedValue.length > 0 &&
      (cappedValue.length < range[0] || cappedValue.length > range[1])
    )
      validation = `Enter between ${range[0]} and ${range[1]} characters.`;
    setLocalError(validation);
    onChange?.({ target: { name, value: cappedValue } });
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        width: fullWidth ? "100%" : "auto",
      }}
    >
      {label ? (
        <FormLabel
          htmlFor={id}
          error={hasError}
          disabled={disabled}
          sx={{
            mb: "8px",
            fontFamily: "Inter, system-ui, sans-serif",
            fontSize: 14,
            fontWeight: 600,
            lineHeight: 1.3,
            color: INK,
            "&.Mui-focused": { color: INK },
            "&.Mui-error": { color: INK },
            "&.Mui-disabled": { color: "#8C95A6" },
          }}
        >
          {label}
          {required ? (
            <Box component="span" sx={{ color: "error.main", ml: "3px" }}>
              *
            </Box>
          ) : null}
        </FormLabel>
      ) : null}
      <TextField
        {...textFieldProps}
        id={id}
        style={inputStyle}
        sx={[fieldStyles(size, multiline), ...(Array.isArray(sx) ? sx : [sx])]}
        fullWidth
        name={name}
        value={value ?? ""}
        onChange={handleChange}
        onClick={onClick}
        onKeyDown={onKeyPress}
        placeholder={placeholder}
        type={
          isPassword
            ? showPassword
              ? "text"
              : "password"
            : email && type === "text"
              ? "email"
              : type
        }
        required={required}
        disabled={disabled}
        multiline={multiline}
        rows={multiline ? rows : undefined}
        size={size}
        autoComplete={
          autoComplete ?? (isPassword ? "current-password" : undefined)
        }
        error={hasError}
        helperText={
          errorMessage ||
          (typeof error === "string" ? error : "") ||
          localError ||
          helperText
        }
        inputProps={{
          ...inputProps,
          "data-testid": test_id ?? inputProps["data-testid"],
          maxLength: adhar
            ? 14
            : pan
              ? 10
              : (maxLength ?? inputProps.maxLength),
        }}
        InputProps={{
          startAdornment: prefix ? (
            <InputAdornment position="start">{prefix}</InputAdornment>
          ) : undefined,
          endAdornment: (
            <>
              {prefixEnd && (
                <InputAdornment position="end">{prefixEnd}</InputAdornment>
              )}
              {isPassword && (
                <InputAdornment position="end">
                  <Tooltip
                    title={showPassword ? "Hide password" : "Show password"}
                  >
                    <IconButton
                      edge="end"
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                      onClick={() => setShowPassword((visible) => !visible)}
                      onMouseDown={(event) => event.preventDefault()}
                      size="small"
                    >
                      {showPassword ? (
                        <VisibilityOffRoundedIcon />
                      ) : (
                        <VisibilityRoundedIcon />
                      )}
                    </IconButton>
                  </Tooltip>
                </InputAdornment>
              )}
            </>
          ),
        }}
      />
    </Box>
  );
}

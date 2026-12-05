import { useId, useLayoutEffect, useRef, useState } from "react";
import { Box, FormHelperText } from "@mui/material";

/* ---------------- design tokens (matched to the design image) ---------------- */
const LABEL_INK = "#343A46"; // label above the box
const TEXT = "#343A46"; // typed text
const PLACEHOLDER = "#8C95A6";
const BORDER = "#E3E6EC";
const BORDER_HOVER = "#C9D0DB";
const ACCENT = "#4C9ACB"; // focus colour
const FONT = "Inter, system-ui, -apple-system, 'Segoe UI', sans-serif";

const LINE_H = 20; // px, line height of the text
const PAD_Y = 11; // px, space above / below the text

export default function TextAreaComponent({
  label,
  name,
  value,
  onChange,
  placeholder,
  rows = 5,
  autoGrow = false,
  maxRows,
  maxLength,
  minLength,
  showCount = false,
  required = false,
  disabled = false,
  error = false,
  errorMessage,
  helperText,
  resize = "none",
  capital = false,
  autoFocus = false,
  fullWidth = true,
  test_id,
  onKeyPress,
  onBlur,
  style,
  sx,
}) {
  const id = useId();
  const ref = useRef(null);
  const [localError, setLocalError] = useState("");
  const text = value ?? "";
  const hasError = Boolean(error || localError);
  const message =
    errorMessage ||
    (typeof error === "string" ? error : "") ||
    localError ||
    helperText;

  /* ---- grow with the content ---- */
  useLayoutEffect(() => {
    if (!autoGrow) return;
    const el = ref.current;
    if (!el) return;
    el.style.height = "auto";
    const limit = maxRows ? maxRows * LINE_H + PAD_Y * 2 : Infinity;
    el.style.height = `${Math.min(el.scrollHeight, limit)}px`;
    el.style.overflowY = el.scrollHeight > limit ? "auto" : "hidden";
  }, [text, autoGrow, maxRows]);

  const handleChange = (event) => {
    let next = event.target.value;
    if (capital && next) next = next.charAt(0).toUpperCase() + next.slice(1);
    if (maxLength) next = next.slice(0, maxLength);
    setLocalError(
      minLength && next.length > 0 && next.length < minLength
        ? `Enter at least ${minLength} characters.`
        : "",
    );
    onChange?.({ target: { name, value: next } });
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        width: fullWidth ? "100%" : "auto",
        ...sx,
      }}
      style={style}
    >
      {/* ---------- label ---------- */}
      {label ? (
        <Box
          component="label"
          htmlFor={id}
          sx={{
            mb: "6px",
            fontFamily: FONT,
            fontSize: 14,
            fontWeight: 500,
            lineHeight: 1.3,
            color: disabled ? PLACEHOLDER : LABEL_INK,
          }}
        >
          {label}
          {required ? (
            <Box component="span" sx={{ color: "error.main", ml: "3px" }}>
              *
            </Box>
          ) : null}
        </Box>
      ) : null}

      {/* ---------- the box ---------- */}
      <Box
        sx={{
          bgcolor: disabled ? "#F5F6F8" : "#fff",
          border: "1px solid",
          borderColor: hasError ? "error.main" : BORDER,
          borderRadius: "8px",
          boxShadow: disabled ? "none" : "0 1px 2px rgba(16, 24, 40, 0.04)",
          overflow: "hidden",
          transition: "border-color .15s ease, box-shadow .15s ease",
          "&:hover": disabled
            ? undefined
            : { borderColor: hasError ? "error.main" : BORDER_HOVER },
          "&:focus-within": {
            borderColor: hasError ? "error.main" : ACCENT,
            boxShadow: hasError
              ? "0 0 0 3px rgba(211,47,47,0.18)"
              : `0 0 0 3px ${ACCENT}2E`,
          },
        }}
      >
        <Box
          component="textarea"
          ref={ref}
          id={id}
          name={name}
          value={text}
          onChange={handleChange}
          onKeyDown={onKeyPress}
          onBlur={onBlur}
          placeholder={placeholder}
          rows={rows}
          maxLength={maxLength}
          required={required}
          disabled={disabled}
          autoFocus={autoFocus}
          aria-invalid={hasError || undefined}
          data-testid={test_id}
          sx={{
            display: "block",
            width: "100%",
            boxSizing: "border-box",
            m: 0,
            px: "16px",
            py: `${PAD_Y}px`,
            border: 0,
            outline: 0,
            bgcolor: "transparent",
            color: TEXT,
            fontFamily: FONT,
            fontSize: 14,
            fontWeight: 500,
            lineHeight: `${LINE_H}px`,
            resize: autoGrow ? "none" : resize,
            "&::placeholder": {
              color: PLACEHOLDER,
              opacity: 1,
              fontWeight: 400,
            },
            "&:disabled": { cursor: "not-allowed", WebkitTextFillColor: PLACEHOLDER },
          }}
        />
      </Box>

      {/* ---------- helper / error text + counter ---------- */}
      {message || (showCount && maxLength) ? (
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            gap: "12px",
            mt: "6px",
            mx: "2px",
          }}
        >
          <FormHelperText
            error={hasError}
            sx={{ m: 0, fontFamily: FONT, fontSize: 12.5 }}
          >
            {message}
          </FormHelperText>
          {showCount && maxLength ? (
            <Box
              component="span"
              sx={{
                ml: "auto",
                fontFamily: FONT,
                fontSize: 12.5,
                color: text.length >= maxLength ? "error.main" : PLACEHOLDER,
                whiteSpace: "nowrap",
              }}
            >
              {text.length} / {maxLength}
            </Box>
          ) : null}
        </Box>
      ) : null}
    </Box>
  );
}
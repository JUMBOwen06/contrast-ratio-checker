# Contrast Ratio Checker

A web-based contrast ratio checker that calculates the contrast between two hexadecimal colours and checks them against the WCAG (Web Content Accessibility Guidelines) standards.

The tool converts hexadecimal colour codes into linear RGB, calculates their relative luminance, and determines the contrast ratio between them to help evaluate text readability and accessibility.

The project started as a Python command-line prototype (`contrast_checker.py`). The webpage in `site/` is now the main tool, with the same logic rewritten in JavaScript.

![The contrast checker webpage showing #fff and #000 with a 21.00:1 ratio, AAA compliant for normal and large text](docs/screenshot.png)

## Features

- Accepts hex codes with or without `#`, including 3-digit shorthand like `#fff`
- Rejects invalid codes with a clear message instead of a wrong result
- Shows the contrast ratio and WCAG AA/AAA compliance for both normal and large text
- Press Enter or click **Check contrast** to submit
- Results are announced to screen readers

## Project Structure

```text
site/
  index.html     Page layout and form
  css/styles.css Styling (matches my portfolio site)
  js/main.js     Contrast calculations and page updates
contrast_checker.py  Original Python command-line prototype
docs/screenshot.png  Screenshot used in this README
```

## How It Works

The program uses four main steps to calculate the contrast ratio.

### 1. Hexadecimal to sRGB

Converts the hexadecimal colour code into three decimal RGB channels (Red, Green, Blue).

For example:

`#424D55` → `[66, 77, 85]`

### 2. sRGB to Linear RGB

Normalizes each RGB channel to a value between 0 and 1, then applies the sRGB linearization formula:

```text
c = channel / 255
if c <= 0.04045:  linear = c / 12.92
else:             linear = ((c + 0.055) / 1.055) ^ 2.4
```

### 3. Relative Luminance

Calculates the relative luminance using the weighted RGB channels:

```text
L = 0.2126 * R + 0.7152 * G + 0.0722 * B
```

### 4. Contrast Ratio

Calculates the contrast ratio by comparing the lighter and darker colours:

```text
ratio = (L1 + 0.05) / (L2 + 0.05)
```

Where:
- `L1` is the lighter colour's relative luminance.
- `L2` is the darker colour's relative luminance.

## WCAG Standards

The calculated ratio is compared against the WCAG accessibility requirements. Large text is 18pt+ regular or 14pt+ bold.

| Standard | Normal Text | Large Text |
|---|---:|---:|
| AA | 4.5:1 | 3:1 |
| AAA | 7:1 | 4.5:1 |

## How to Run

### Webpage

1. Open `site/index.html` in a web browser.
2. Enter two hex colour codes and press **Check contrast** (or Enter).

For example, `#F4F7F9` and `#424D55` give:

```text
8.05:1
Normal text: WCAG AAA Compliant
Large text (18pt+, or 14pt+ bold): WCAG AAA Compliant
```

### Python prototype

```text
python contrast_checker.py
```

```text
Enter your first hex colour (e.g. #1a2b3c): #F4F7F9
Enter your second hex colour (e.g. #fff): #424D55

Contrast Ratio: 8.05:1
Normal text: WCAG AAA Compliant
Large text:  WCAG AAA Compliant
```

## Future Improvements

- Display colour previews.
- Add colour pickers alongside the text inputs.
- Accept other colour formats (RGB, HSL).

## Author

Owen Fugger

Created 04/11/2026, updated 07/12/2026

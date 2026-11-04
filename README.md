# Contrast Ratio Checker

A Python-based contrast ratio checker that calculates the contrast between two hexadecimal colours using the WCAG (Web Content Accessibility Guidelines) standards.

The tool converts hexadecimal colour codes into linear RGB, calculates their relative luminance, and determines the contrast ratio between them to help evaluate text readability and accessibility.

## How It Works

The program uses four main steps to calculate the contrast ratio.

### 1. Hexadecimal to sRGB

Converts the hexadecimal colour code into three decimal RGB channels (Red, Green, Blue).

For example:

`#424D55` → `[66, 77, 85]`

### 2. sRGB to Linear RGB

Normalizes each RGB channel to a value between 0 and 1, then applies the sRGB linearization formula.

### 3. Relative Luminance

Calculates the relative luminance using the weighted RGB channels.


### 4. Contrast Ratio

Calculates the contrast ratio by comparing the lighter and darker colours.

Where:
- \(L_1\) is the lighter colour's relative luminance.
- \(L_2\) is the darker colour's relative luminance.

## WCAG Standards

The calculated ratio can be compared against WCAG accessibility requirements.

| Standard | Normal Text | Large Text |
|---|---:|---:|
| AA | 4.5:1 | 3:1 |
| AAA | 7:1 | 4.5:1 |

## How to Run

1. Enter two hexadecimal colour codes when prompted.

Example:

```text
Enter your first hex colour (include '#'): #F4F7F9
Enter your second hex colour (include '#'): #424D55

Contrast Ratio: 8.05:1
```

## Future Improvements

- Add hexadecimal input validation.
- Automatically determine WCAG AA and AAA compliance.
- Display colour previews.
- Create a web-based interface.

## Author

Owen Fugger

04/11/2026

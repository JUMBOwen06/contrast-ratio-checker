# Contrast ratio checker (command-line prototype for the webpage in site/)
# The maths follows the WCAG 2.2 definitions of relative luminance and contrast ratio:
# https://www.w3.org/TR/WCAG22/#dfn-relative-luminance


def linearize_rgb(color):
    """Convert an sRGB channel (0-255) to linear RGB (0-1)."""
    c = color / 255

    # Screens store colour "gamma encoded", so undo that before comparing brightness.
    # Very dark values use a straight line, everything else the 2.4 power curve.
    if c <= 0.04045:
        return c / 12.92
    else:
        return ((c + 0.055) / 1.055) ** 2.4


def get_relative_luminance(hex_code):
    """Calculate the relative luminance (0 = black, 1 = white) of a hex colour."""
    rgb = []

    # The '#' is optional, so remove it before reading the channels
    hex_code = hex_code.strip().lstrip("#")

    # Expand shorthand like 'fff' to 'ffffff'
    if len(hex_code) == 3:
        hex_code = "".join(ch * 2 for ch in hex_code)

    if len(hex_code) != 6 or not all(ch in "0123456789abcdefABCDEF" for ch in hex_code):
        raise ValueError(f"'{hex_code}' is not a valid hex colour")

    # Each pair of hex digits is one channel: red, green, blue
    rgb.append(int(hex_code[0:2], 16))
    rgb.append(int(hex_code[2:4], 16))
    rgb.append(int(hex_code[4:6], 16))

    # Linearize RGB channels
    r = linearize_rgb(rgb[0])
    g = linearize_rgb(rgb[1])
    b = linearize_rgb(rgb[2])

    # Weighted sum: our eyes are most sensitive to green and least to blue
    luminance = (0.2126 * r) + (0.7152 * g) + (0.0722 * b)

    return luminance


def get_contrast_ratio(lum1, lum2):
    """Calculate the WCAG contrast ratio, from 1 (same colour) to 21 (black on white)."""
    lighter = max(lum1, lum2)
    darker = min(lum1, lum2)

    # The 0.05 accounts for screen glare and stops dividing by zero for black
    ratio = (lighter + 0.05) / (darker + 0.05)

    return ratio


def get_wcag_level(ratio, aa_min, aaa_min):
    """Return the WCAG level a ratio meets, given the AA and AAA minimums."""
    if ratio >= aaa_min:
        return "WCAG AAA Compliant"
    elif ratio >= aa_min:
        return "WCAG AA Compliant"
    else:
        return "Fail"


def ask_for_luminance(prompt):
    """Keep asking until the user enters a valid hex colour."""
    while True:
        try:
            return get_relative_luminance(input(prompt))
        except ValueError:
            print("Please enter a hex colour like #1a2b3c or #fff.")


# Main program (skipped when this file is imported)
if __name__ == "__main__":
    print("\n======================================")
    print("       Contrast Ratio Checker")
    print("======================================\n")

    L1 = ask_for_luminance("Enter your first hex colour (e.g. #1a2b3c): ")
    L2 = ask_for_luminance("Enter your second hex colour (e.g. #fff): ")
    r = get_contrast_ratio(L1, L2)

    print(f"\nContrast Ratio: {r:.2f}:1")
    print(f"Normal text: {get_wcag_level(r, 4.5, 7)}")
    # WCAG large text is 18pt+ regular or 14pt+ bold
    print(f"Large text:  {get_wcag_level(r, 3, 4.5)}")

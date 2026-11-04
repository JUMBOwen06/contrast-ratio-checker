# Contrast ratio checker for hackathon 2 - CSCI 1170
def linearize_rgb(color):
    """Convert an sRGB channel (0-255) to linear RGB."""
    c = color / 255

    if c <= 0.04045:
        return c / 12.92
    else:
        return ((c + 0.055) / 1.055) ** 2.4


def get_relative_luminance(hex_code):
    """Calculate the relative luminance of a hex colour."""
    rgb = []

    # Convert hexadecimal channels to decimal RGB
    rgb.append(int(hex_code[1:3], 16))
    rgb.append(int(hex_code[3:5], 16))
    rgb.append(int(hex_code[5:7], 16))

    # Linearize RGB channels
    r = linearize_rgb(rgb[0])
    g = linearize_rgb(rgb[1])
    b = linearize_rgb(rgb[2])

    # Calculate relative luminance
    luminance = (0.2126 * r) + (0.7152 * g) + (0.0722 * b)

    return luminance


def get_contrast_ratio(lum1, lum2):
    """Calculate the WCAG contrast ratio between two colours."""
    lighter = max(lum1, lum2)
    darker = min(lum1, lum2)

    ratio = (lighter + 0.05) / (darker + 0.05)

    return ratio


# Main program
print("\n======================================")
print("       Contrast Ratio Checker")
print("======================================\n")

first = input("Enter your first hex colour (include '#'): ")
second = input("Enter your second hex colour (include '#'): ")

L1 = get_relative_luminance(first)
L2 = get_relative_luminance(second)
r = get_contrast_ratio(L1, L2)

print(f"\nContrast Ratio: {r:.2f}:1")

if r >= 7:
    print("WACG AAA Compliant")
elif r >= 4.5:
    print("WACG AA Compliant")
else:
    print("Fail")





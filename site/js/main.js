// Contrast ratio checker: the maths follows the WCAG 2.2 definitions of
// relative luminance and contrast ratio (https://www.w3.org/TR/WCAG22/#dfn-relative-luminance)

// Convert one sRGB channel (0-255) to linear light (0-1).
// Screens store colour "gamma encoded", so the value has to be undone before
// brightness can be compared. Very dark values use a straight line (divide by
// 12.92), everything else uses the 2.4 power curve.
function linearize_rgb(color) {
    let c = color / 255;

    if (c <= 0.04045) {
        return c / 12.92;
    } else {
        return ((c + 0.055) / 1.055) ** 2.4;
    }
}

// Turn a hex code like "#1a2b3c" or "fff" into its relative luminance
// (0 = black, 1 = white). Throws an Error if the code is not valid.
function get_relative_luminance(code) {
    let rgb = [];

    let hex_code = strip(code);

    // Expand shorthand like "fff" to "ffffff"
    if (hex_code.length === 3) {
        hex_code = hex_code.split("").map(ch => ch + ch).join("");
    }

    // parseInt ignores bad characters ("1g" reads as 1), so check the whole code first
    if (!/^[0-9a-f]{6}$/i.test(hex_code)) {
        throw new Error("Please enter a hex colour like #1a2b3c or #fff.");
    }

    // Each pair of hex digits is one channel: red, green, blue
    rgb.push(parseInt(hex_code.slice(0, 2), 16));
    rgb.push(parseInt(hex_code.slice(2, 4), 16));
    rgb.push(parseInt(hex_code.slice(4, 6), 16));

    let r = linearize_rgb(rgb[0]);
    let g = linearize_rgb(rgb[1]);
    let b = linearize_rgb(rgb[2]);

    // Weighted sum: our eyes are most sensitive to green and least to blue
    let luminance = (0.2126 * r) + (0.7152 * g) + (0.0722 * b);

    return luminance;
}

// Remove surrounding spaces and an optional leading "#"
function strip(str) {
    return str.trim().replace(/^#/, "");
}

// WCAG contrast ratio, from 1:1 (same colour) to 21:1 (black on white).
// The 0.05 accounts for glare on a real screen and stops dividing by zero for black.
function contrast_ratio(lum1, lum2) {
    let lighter = 0;
    let darker = 0;

    if (lum1 >= lum2) {
        lighter = lum1;
        darker = lum2;
    } else {
        lighter = lum2;
        darker = lum1;
    }

    let ratio = (lighter + 0.05) / (darker + 0.05);

    return ratio;
}

// Return the WCAG level a ratio meets, given the AA and AAA minimums.
// Compare the unrounded ratio: 4.499 must fail even though it displays as 4.50.
function WCAG_level(ratio, aa_min, aaa_min) {
    if (ratio >= aaa_min) {
        return "WCAG AAA Compliant";
    } else if (ratio >= aa_min) {
        return "WCAG AA Compliant";
    } else {
        return "Fail";
    }
}

document.getElementById("input-fields").addEventListener("submit", check_contrast);

// Runs when the form is submitted (button click or Enter)
function check_contrast(event) {
    event.preventDefault();  // stop the form reloading the page

    let result = document.getElementById("result");
    let normal_text = document.getElementById("normal-text");
    let large_text = document.getElementById("large-text");

    let hex1 = document.getElementById("l1").value;
    let hex2 = document.getElementById("l2").value;
    let lum1, lum2;

    try {
        lum1 = get_relative_luminance(hex1);
        lum2 = get_relative_luminance(hex2);
    } catch (error) {
        // Show the problem instead of a NaN result, and reset the compliance lines
        result.textContent = error.message;
        result.classList.add("error");
        normal_text.textContent = "Normal text: —";
        large_text.textContent = "Large text: —";
        return;
    }

    let ratio = contrast_ratio(lum1, lum2);

    result.textContent = ratio.toFixed(2) + ":1";
    result.classList.remove("error");

    // Normal text needs 4.5:1 (AA) or 7:1 (AAA); large text only 3:1 or 4.5:1
    let normal_level = WCAG_level(ratio, 4.5, 7);
    let large_level = WCAG_level(ratio, 3, 4.5);

    normal_text.textContent = "Normal text: " + normal_level;
    large_text.textContent = "Large text (18pt+, or 14pt+ bold): " + large_level;
}

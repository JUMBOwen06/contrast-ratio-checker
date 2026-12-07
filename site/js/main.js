function linearize_rgb(color) {
    let c = color / 255

    if (c <= 0.04045) {
        return c / 12.92;
    } else {
        return ((c + 0.055) / 1.055) ** 2.4;
    }
}



function get_relative_luminance(code) {
    let rgb = [];

    let hex_code = strip(code);
    
    if (hex_code.length === 3) {
        hex_code = hex_code.split("").map(ch => ch + ch).join("");
    }

    // parseInt ignores bad characters ("1g" reads as 1), so check the whole code first
    if (!/^[0-9a-f]{6}$/i.test(hex_code)) {
        throw new Error("Please enter a hex colour like #1a2b3c or #fff.");
    }

    rgb.push(parseInt(hex_code.slice(0, 2), 16));
    rgb.push(parseInt(hex_code.slice(2, 4), 16));
    rgb.push(parseInt(hex_code.slice(4, 6), 16));

    let r = linearize_rgb(rgb[0]);
    let g = linearize_rgb(rgb[1]);
    let b = linearize_rgb(rgb[2]);
    
    //console.log(r,g,b)

    let luminance = (0.2126 * r) + (0.7152 * g) + (0.0722 * b);

    return luminance;
}


function strip(str) {
  return str.trim().replace(/^#/, '');
} 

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

// Constant loop until a good answer is given
function ask_for_luminance() {
    while (True) {
        try {
            return get_relative_luminance(input(prompt))
        } catch (TypeError) {
            console.log("Error ")
        }
    }
}



function WCAG_level(ratio, aa_min, aaa_min) {
    if (ratio >= aaa_min) {
        return "WCAG AAA Compliant";
    } else if (ratio >= aa_min) {
        return "WCAG AA Compliant";
    } else {
        return "Fail";   
    }
}


/*
const code = "#eee";
linearize_rgb();
get_relative_luminance(code);
*/


document.getElementById("submit").addEventListener("click", myFunctionVar);

function myFunctionVar() {
    let L1 = document.getElementById("l1").value;
    let L2 = document.getElementById("l2").value;
    let hex1, hex2;

    try {
        hex1 = get_relative_luminance(L1);
        hex2 = get_relative_luminance(L2);
    } catch (error) {
        // Show the problem instead of a NaN result
        document.getElementById("result").textContent = error.message;
        document.getElementById("normal-text").textContent = "";
        document.getElementById("large-text").textContent = "";
        return;
    }


    let r = contrast_ratio(hex1, hex2);
    console.log(r);

    document.getElementById("result").textContent = r.toFixed(2) + ":1";

    let aa_veri = WCAG_level(r, 4.5, 7);
    let aaa_veri = WCAG_level(r, 3, 4.5);

    console.log(aa_veri, aaa_veri);
    document.getElementById("normal-text").textContent = aa_veri;

    document.getElementById("large-text").textContent = aaa_veri;
}

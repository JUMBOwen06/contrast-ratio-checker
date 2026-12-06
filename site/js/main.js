function linearize_rgb(color) {
    let c = color / 255

    if (c <= 0.04045) {
        return c / 12.92;
    } else {
        return ((c + 0.055) / 1.055) ** 2.4;
    }
}


function get_relative_luminance() {
    rgb = [];

    
}

linearize_rgb();
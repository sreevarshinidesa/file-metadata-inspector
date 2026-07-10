let metadata = {};

const input = document.getElementById("fileInput");
const drop = document.getElementById("dropArea");
const preview = document.getElementById("preview");

// Upload
input.addEventListener("change", () => {
    handleFile(input.files[0]);
});

// Drag & Drop
drop.addEventListener("dragover", (e) => {
    e.preventDefault();
});

drop.addEventListener("drop", (e) => {
    e.preventDefault();
    handleFile(e.dataTransfer.files[0]);
});

function cleanText(text) {
    if (!text) return "Not Available";

    return text
        .replace(/\0/g, "")          // Remove null characters
        .replace(/[^\x20-\x7E]/g, "") // Remove non-printable characters
        .trim();
}

// Convert EXIF rational values to float
function rationalToFloat(r) {
    if (typeof r === "number") return r;
    if (r && typeof r.numerator !== "undefined") {
        return r.numerator / r.denominator;
    }
    return Number(r);
}

// Convert DMS to Decimal Degrees
function convertDMSToDD(dms, ref) {
    if (!dms || dms.length !== 3) return null;

    const degrees = rationalToFloat(dms[0]);
    const minutes = rationalToFloat(dms[1]);
    const seconds = rationalToFloat(dms[2]);

    if (
        isNaN(degrees) ||
        isNaN(minutes) ||
        isNaN(seconds)
    ) {
        return null;
    }

    let dd = degrees + minutes / 60 + seconds / 3600;

    if (ref === "S" || ref === "W") {
        dd = -dd;
    }

    return dd.toFixed(6);
}

function handleFile(file) {

    if (!file) return;

    metadata = {
        name: file.name,
        size: (file.size / 1024).toFixed(2) + " KB",
        type: file.type,
        modified: new Date(file.lastModified).toLocaleString()
    };

    document.getElementById("fileName").innerText = file.name;
    document.getElementById("fileSize").innerText = metadata.size;
    document.getElementById("fileType").innerText = file.type;
    document.getElementById("modifiedDate").innerText = metadata.modified;

    // Reset values
    document.getElementById("width").innerText = "-";
    document.getElementById("height").innerText = "-";
    document.getElementById("make").innerText = "-";
    document.getElementById("model").innerText = "-";
    document.getElementById("dateTaken").innerText = "-";
    document.getElementById("gps").innerText = "-";

    if (file.type.startsWith("image")) {

        preview.style.display = "block";
        preview.src = URL.createObjectURL(file);

        const img = new Image();

        img.onload = () => {

            document.getElementById("width").innerText =
                img.width + " px";

            document.getElementById("height").innerText =
                img.height + " px";

            metadata.width = img.width;
            metadata.height = img.height;

        };

        img.src = preview.src;

        EXIF.getData(file, function () {

            const make = cleanText(EXIF.getTag(this, "Make"));
const model = cleanText(EXIF.getTag(this, "Model"));
            const date = EXIF.getTag(this, "DateTimeOriginal");

            document.getElementById("make").innerText =
                make || "Not Available";

            document.getElementById("model").innerText =
                model || "Not Available";

            document.getElementById("dateTaken").innerText =
                date || "Not Available";

            metadata.make = make || "Not Available";
            metadata.model = model || "Not Available";
            metadata.dateTaken = date || "Not Available";

            const lat = EXIF.getTag(this, "GPSLatitude");
            const lon = EXIF.getTag(this, "GPSLongitude");
            const latRef = EXIF.getTag(this, "GPSLatitudeRef");
            const lonRef = EXIF.getTag(this, "GPSLongitudeRef");

            if (lat && lon && latRef && lonRef) {

                const latitude = convertDMSToDD(lat, latRef);
                const longitude = convertDMSToDD(lon, lonRef);

                if (latitude && longitude) {

                    document.getElementById("gps").innerText =
                        latitude + ", " + longitude;

                    metadata.gps =
                        latitude + ", " + longitude;

                } else {

                    document.getElementById("gps").innerText = "Not Available";

                    metadata.gps =
                        "GPS format not supported";
                }

            } else {

                document.getElementById("gps").innerText =
                    "Not Available";

                metadata.gps =
                    "Not Available";
            }

        });

    } else {

        preview.style.display = "none";

    }

}

// Dark Mode
document.getElementById("themeBtn").onclick = () => {
    document.body.classList.toggle("dark");
};

// Download Metadata JSON
document.getElementById("downloadBtn").onclick = () => {

    const blob = new Blob(
        [JSON.stringify(metadata, null, 2)],
        { type: "application/json" }
    );

    const link = document.createElement("a");

    link.href = URL.createObjectURL(blob);

    link.download = "metadata.json";

    link.click();

};
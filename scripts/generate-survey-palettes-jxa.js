ObjC.import("AppKit");
ObjC.import("Foundation");

function unwrap(value) {
  return ObjC.unwrap(value);
}

function isImageFile(name) {
  return /\.(jpe?g|png)$/i.test(String(name || ""));
}

function quantize(value) {
  return Math.max(0, Math.min(7, Math.floor(value * 8)));
}

function hexFromRgb(r, g, b) {
  function toHex(n) {
    var value = Math.max(0, Math.min(255, Math.round(n)));
    return ("0" + value.toString(16)).slice(-2).toUpperCase();
  }
  return "#" + toHex(r) + toHex(g) + toHex(b);
}

function dominantColors(filePath) {
  var rep = $.NSBitmapImageRep.imageRepWithContentsOfFile($(filePath));
  if (!rep) return [];

  var width = unwrap(rep.pixelsWide);
  var height = unwrap(rep.pixelsHigh);
  if (!width || !height) return [];

  var sampleCols = Math.min(28, width);
  var sampleRows = Math.min(28, height);
  var buckets = {};

  for (var sy = 0; sy < sampleRows; sy += 1) {
    for (var sx = 0; sx < sampleCols; sx += 1) {
      var px = Math.min(width - 1, Math.floor((sx / sampleCols) * width));
      var py = Math.min(height - 1, Math.floor((sy / sampleRows) * height));
      var color = rep.colorAtXY(px, py);
      if (!color) continue;

      var alpha = unwrap(color.alphaComponent);
      if (alpha < 0.1) continue;

      var red = unwrap(color.redComponent);
      var green = unwrap(color.greenComponent);
      var blue = unwrap(color.blueComponent);
      var avg = (red + green + blue) / 3;
      if (avg > 0.98) continue;

      var key = quantize(red) + "-" + quantize(green) + "-" + quantize(blue);
      if (!buckets[key]) {
        buckets[key] = { count: 0, r: 0, g: 0, b: 0 };
      }
      buckets[key].count += 1;
      buckets[key].r += red * 255;
      buckets[key].g += green * 255;
      buckets[key].b += blue * 255;
    }
  }

  return Object.keys(buckets)
    .map(function (key) {
      var bucket = buckets[key];
      return {
        count: bucket.count,
        color: hexFromRgb(bucket.r / bucket.count, bucket.g / bucket.count, bucket.b / bucket.count)
      };
    })
    .sort(function (a, b) {
      if (b.count !== a.count) return b.count - a.count;
      return a.color.localeCompare(b.color);
    })
    .slice(0, 3)
    .map(function (entry) {
      return entry.color;
    });
}

function listDirectory(path) {
  var error = Ref();
  var items = $.NSFileManager.defaultManager.contentsOfDirectoryAtPathError($(path), error);
  if (!items) return [];
  return ObjC.deepUnwrap(items);
}

function writeTextFile(path, text) {
  var error = Ref();
  var ok = $(text).writeToFileAtomicallyEncodingError($(path), true, $.NSUTF8StringEncoding, error);
  if (!ok) {
    throw new Error("Failed to write " + path);
  }
}

function main() {
  var argv = $.NSProcessInfo.processInfo.arguments;
  var argc = unwrap(argv.count);
  var inputRoot = argc > 4 ? String(unwrap(argv.objectAtIndex(4))) : "visual-survey";
  var outputPath = argc > 5 ? String(unwrap(argv.objectAtIndex(5))) : inputRoot + "/palettes.json";
  var fileManager = $.NSFileManager.defaultManager;
  var yearDirs = listDirectory(inputRoot).filter(function (name) {
    return /^\d{4}$/.test(String(name || ""));
  });
  var result = {};

  yearDirs.sort().forEach(function (year) {
    var yearPath = inputRoot + "/" + year;
    var files = listDirectory(yearPath).filter(isImageFile).sort();
    if (!files.length) return;
    var yearMap = {};
    files.forEach(function (fileName) {
      var address = String(fileName).replace(/\.[^.]+$/, "");
      var colors = dominantColors(yearPath + "/" + fileName);
      if (colors.length) {
        yearMap[address] = colors;
      }
    });
    if (Object.keys(yearMap).length) {
      result[year] = yearMap;
    }
  });

  var outputDir = outputPath.replace(/\/[^/]+$/, "");
  if (outputDir && !fileManager.fileExistsAtPath($(outputDir))) {
    fileManager.createDirectoryAtPathWithIntermediateDirectoriesAttributesError($(outputDir), true, null, null);
  }
  writeTextFile(outputPath, JSON.stringify(result, null, 2));
  console.log("Wrote palettes for " + Object.keys(result).reduce(function (sum, year) {
    return sum + Object.keys(result[year]).length;
  }, 0) + " images to " + outputPath);
}

main();

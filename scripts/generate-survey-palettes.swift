#!/usr/bin/swift

import AppKit
import Foundation

struct PaletteEntry: Encodable {
  let year: String
  let address: String
  let colors: [String]
}

struct ColorBucket {
  var count: Int = 0
  var totalR: Double = 0
  var totalG: Double = 0
  var totalB: Double = 0

  mutating func add(r: UInt8, g: UInt8, b: UInt8) {
    count += 1
    totalR += Double(r)
    totalG += Double(g)
    totalB += Double(b)
  }

  func hex() -> String {
    guard count > 0 else { return "#9bb2d2" }
    let r = Int((totalR / Double(count)).rounded())
    let g = Int((totalG / Double(count)).rounded())
    let b = Int((totalB / Double(count)).rounded())
    return String(format: "#%02X%02X%02X", max(0, min(255, r)), max(0, min(255, g)), max(0, min(255, b)))
  }
}

func isImageFile(_ url: URL) -> Bool {
  let allowed = Set(["jpg", "jpeg", "png", "JPG", "JPEG", "PNG"])
  return allowed.contains(url.pathExtension)
}

func resizedBitmap(from imageURL: URL, size: Int = 28) -> NSBitmapImageRep? {
  guard let image = NSImage(contentsOf: imageURL) else { return nil }
  let rep = NSBitmapImageRep(
    bitmapDataPlanes: nil,
    pixelsWide: size,
    pixelsHigh: size,
    bitsPerSample: 8,
    samplesPerPixel: 4,
    hasAlpha: true,
    isPlanar: false,
    colorSpaceName: .deviceRGB,
    bytesPerRow: size * 4,
    bitsPerPixel: 32
  )
  guard let bitmap = rep else { return nil }

  NSGraphicsContext.saveGraphicsState()
  guard let context = NSGraphicsContext(bitmapImageRep: bitmap) else { return nil }
  NSGraphicsContext.current = context
  context.imageInterpolation = .high
  image.draw(in: NSRect(x: 0, y: 0, width: size, height: size))
  context.flushGraphics()
  NSGraphicsContext.restoreGraphicsState()
  return bitmap
}

func dominantColors(for imageURL: URL, count targetCount: Int = 3) -> [String] {
  guard let bitmap = resizedBitmap(from: imageURL), let data = bitmap.bitmapData else { return [] }
  let width = bitmap.pixelsWide
  let height = bitmap.pixelsHigh
  let bytesPerRow = bitmap.bytesPerRow
  var buckets: [String: ColorBucket] = [:]

  for y in 0..<height {
    for x in 0..<width {
      let offset = y * bytesPerRow + x * 4
      let r = data[offset]
      let g = data[offset + 1]
      let b = data[offset + 2]
      let a = data[offset + 3]
      if a < 12 { continue }

      let avg = (Int(r) + Int(g) + Int(b)) / 3
      if avg > 248 { continue }

      let key = "\(Int(r) / 32)-\(Int(g) / 32)-\(Int(b) / 32)"
      var bucket = buckets[key] ?? ColorBucket()
      bucket.add(r: r, g: g, b: b)
      buckets[key] = bucket
    }
  }

  let sorted = buckets.values
    .sorted { lhs, rhs in
      if lhs.count == rhs.count {
        return lhs.hex() < rhs.hex()
      }
      return lhs.count > rhs.count
    }
    .map { $0.hex() }

  var palette: [String] = []
  for color in sorted {
    if palette.contains(color) { continue }
    palette.append(color)
    if palette.count == targetCount { break }
  }
  return palette
}

let args = CommandLine.arguments
let inputPath = args.count > 1 ? args[1] : "visual-survey"
let outputPath = args.count > 2 ? args[2] : "\(inputPath)/palettes.json"

let inputURL = URL(fileURLWithPath: inputPath, isDirectory: true)
let outputURL = URL(fileURLWithPath: outputPath)
let fileManager = FileManager.default

guard let yearDirs = try? fileManager.contentsOfDirectory(at: inputURL, includingPropertiesForKeys: nil) else {
  fputs("Unable to read input directory: \(inputPath)\n", stderr)
  exit(1)
}

var results: [String: [String: [String]]] = [:]

for yearDir in yearDirs.sorted(by: { $0.lastPathComponent < $1.lastPathComponent }) {
  let year = yearDir.lastPathComponent
  if !CharacterSet.decimalDigits.isSuperset(of: CharacterSet(charactersIn: year)) { continue }
  guard let imageFiles = try? fileManager.contentsOfDirectory(at: yearDir, includingPropertiesForKeys: nil) else {
    continue
  }

  for fileURL in imageFiles where isImageFile(fileURL) {
    let address = fileURL.deletingPathExtension().lastPathComponent
    let colors = dominantColors(for: fileURL)
    if colors.isEmpty { continue }
    var yearMap = results[year] ?? [:]
    yearMap[address] = colors
    results[year] = yearMap
  }
}

let encoder = JSONEncoder()
encoder.outputFormatting = [.prettyPrinted, .sortedKeys]

do {
  let data = try encoder.encode(results)
  try fileManager.createDirectory(at: outputURL.deletingLastPathComponent(), withIntermediateDirectories: true)
  try data.write(to: outputURL)
  print("Wrote palettes for \(results.values.reduce(0) { $0 + $1.count }) images to \(outputURL.path)")
} catch {
  fputs("Failed to write palettes: \(error)\n", stderr)
  exit(1)
}

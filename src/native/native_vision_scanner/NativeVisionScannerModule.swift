internal import ExpoModulesCore
import UIKit
import Vision

class NativeVisionScannerModule: Module {
    public func definition() -> ModuleDefinition {
        Name("NativeVisionScanner")

        AsyncFunction("scanImage") { (imageUri: String) async throws -> VisionScanResultRecord in
            let image = try NativeVisionImageLoader.loadImage(from: imageUri)

            async let barcodes = NativeVisionScanner.scanBarcodes(image: image)

            async let texts = NativeVisionScanner.recognizeText(image: image)

            return try await VisionScanResultRecord(
                barcodes: barcodes,
                texts: texts
            )
        }

        AsyncFunction("scanBarcodes") { (imageUri: String) async throws -> [VisionBarcodeRecord] in
            let image = try NativeVisionImageLoader.loadImage(from: imageUri)
            return try await NativeVisionScanner.scanBarcodes(image: image)
        }

        AsyncFunction("recognizeText") { (imageUri: String) async throws -> [VisionTextRecord] in
            let image = try NativeVisionImageLoader.loadImage(from: imageUri)
            return try await NativeVisionScanner.recognizeText(image: image)
        }
    }
}

// MARK: - Records

struct VisionBoundingBoxRecord: Record {
    @Field
    var x: Double = 0

    @Field
    var y: Double = 0

    @Field
    var width: Double = 0

    @Field
    var height: Double = 0

    init() {}

    init(x: Double, y: Double, width: Double, height: Double) {
        self.x = x
        self.y = y
        self.width = width
        self.height = height
    }
}

struct VisionBarcodeRecord: Record {
    @Field
    var payload: String = ""

    @Field
    var symbology: String = ""

    @Field
    var confidence: Double = 0

    @Field
    var boundingBox: VisionBoundingBoxRecord = VisionBoundingBoxRecord()

    init() {}

    init(
        payload: String,
        symbology: String,
        confidence: Double,
        boundingBox: VisionBoundingBoxRecord
    ) {
        self.payload = payload
        self.symbology = symbology
        self.confidence = confidence
        self.boundingBox = boundingBox
    }
}

struct VisionTextRecord: Record {
    @Field
    var text: String = ""

    @Field
    var confidence: Double = 0

    @Field
    var boundingBox: VisionBoundingBoxRecord = VisionBoundingBoxRecord()

    init() {}

    init(
        text: String,
        confidence: Double,
        boundingBox: VisionBoundingBoxRecord
    ) {
        self.text = text
        self.confidence = confidence
        self.boundingBox = boundingBox
    }
}

struct VisionScanResultRecord: Record {
    @Field
    var barcodes: [VisionBarcodeRecord] = []

    @Field
    var texts: [VisionTextRecord] = []

    init() {}

    init(barcodes: [VisionBarcodeRecord], texts: [VisionTextRecord]) {
        self.barcodes = barcodes
        self.texts = texts
    }
}

// MARK: - Errors

enum NativeVisionScannerError: Error {
    case invalidImageUri
    case cannotLoadImage
    case cannotCreateCGImage
}

// MARK: - Image Loader

final class NativeVisionImageLoader {
    static func loadImage(from imageUri: String) throws -> UIImage {
        let url: URL

        if imageUri.hasPrefix("file://") {
            guard let parsedUrl = URL(string: imageUri) else {
                throw NativeVisionScannerError.invalidImageUri
            }
            url = parsedUrl
        } else {
            url = URL(fileURLWithPath: imageUri)
        }

        guard let image = UIImage(contentsOfFile: url.path) else {
            throw NativeVisionScannerError.cannotLoadImage
        }

        return image
    }
}

// MARK: - Scanner

final class NativeVisionScanner {
    static func scanBarcodes(image: UIImage) async throws -> [VisionBarcodeRecord] {
        guard let cgImage = image.cgImage else {
            throw NativeVisionScannerError.cannotCreateCGImage
        }

        return try await withCheckedThrowingContinuation { continuation in
            let request = VNDetectBarcodesRequest { request, error in
                if let error {
                    continuation.resume(throwing: error)
                    return
                }

                let observations = request.results as? [VNBarcodeObservation] ?? []

                let results = observations.map { observation in
                    VisionBarcodeRecord(
                        payload: observation.payloadStringValue ?? "",
                        symbology: observation.symbology.rawValue,
                        confidence: Double(observation.confidence),
                        boundingBox: VisionBoundingBoxRecord(
                            x: Double(observation.boundingBox.origin.x),
                            y: Double(observation.boundingBox.origin.y),
                            width: Double(observation.boundingBox.width),
                            height: Double(observation.boundingBox.height)
                        )
                    )
                }

                continuation.resume(returning: results)
            }

            let handler = VNImageRequestHandler(
                cgImage: cgImage,
                orientation: NativeVisionImageOrientation.cgImagePropertyOrientation(from: image),
                options: [:]
            )

            do {
                try handler.perform([request])
            } catch {
                continuation.resume(throwing: error)
            }
        }
    }

    static func recognizeText(image: UIImage) async throws -> [VisionTextRecord] {
        guard let cgImage = image.cgImage else {
            throw NativeVisionScannerError.cannotCreateCGImage
        }

        return try await withCheckedThrowingContinuation { continuation in
            let request = VNRecognizeTextRequest { request, error in
                if let error {
                    continuation.resume(throwing: error)
                    return
                }

                let observations = request.results as? [VNRecognizedTextObservation] ?? []

                let results = observations.compactMap { observation -> VisionTextRecord? in
                    guard let candidate = observation.topCandidates(1).first else {
                        return nil
                    }

                    return VisionTextRecord(
                        text: candidate.string,
                        confidence: Double(candidate.confidence),
                        boundingBox: VisionBoundingBoxRecord(
                            x: Double(observation.boundingBox.origin.x),
                            y: Double(observation.boundingBox.origin.y),
                            width: Double(observation.boundingBox.width),
                            height: Double(observation.boundingBox.height)
                        )
                    )
                }

                continuation.resume(returning: results)
            }

            request.recognitionLevel = .accurate
            request.usesLanguageCorrection = true
            request.recognitionLanguages = ["vi-VN", "en-US"]

            let handler = VNImageRequestHandler(
                cgImage: cgImage,
                orientation: NativeVisionImageOrientation.cgImagePropertyOrientation(from: image),
                options: [:]
            )

            do {
                try handler.perform([request])
            } catch {
                continuation.resume(throwing: error)
            }
        }
    }
}

// MARK: - Orientation Helper

final class NativeVisionImageOrientation {
    static func cgImagePropertyOrientation(from image: UIImage) -> CGImagePropertyOrientation {
        switch image.imageOrientation {
        case .up:
            return .up
        case .upMirrored:
            return .upMirrored
        case .down:
            return .down
        case .downMirrored:
            return .downMirrored
        case .left:
            return .left
        case .leftMirrored:
            return .leftMirrored
        case .right:
            return .right
        case .rightMirrored:
            return .rightMirrored
        @unknown default:
            return .up
        }
    }
}

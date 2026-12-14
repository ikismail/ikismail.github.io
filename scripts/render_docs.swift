import Foundation
import PDFKit
import AppKit

func renderPDF(pdfPath: String, outputDir: String) {
    let pdfURL = URL(fileURLWithPath: pdfPath)
    guard let doc = PDFDocument(url: pdfURL) else {
        print("Error: Failed to load PDF at \(pdfPath)")
        return
    }
    
    let fileManager = FileManager.default
    try? fileManager.createDirectory(atPath: outputDir, withIntermediateDirectories: true)
    
    // Copy PDF into output folder
    let pdfFileName = pdfURL.lastPathComponent
    let destPDF = URL(fileURLWithPath: outputDir).appendingPathComponent(pdfFileName)
    try? fileManager.removeItem(at: destPDF)
    try? fileManager.copyItem(at: pdfURL, to: destPDF)
    print("Copied \(pdfFileName) -> \(outputDir)/")
    
    // Render each page as PNG
    for i in 0..<doc.pageCount {
        guard let page = doc.page(at: i) else { continue }
        let bounds = page.bounds(for: .mediaBox)
        let scale: CGFloat = 2.0 // High quality 144 DPI
        let imageSize = NSSize(width: bounds.width * scale, height: bounds.height * scale)
        
        let img = NSImage(size: imageSize)
        img.lockFocus()
        if let context = NSGraphicsContext.current?.cgContext {
            context.setFillColor(NSColor.white.cgColor)
            context.fill(CGRect(origin: .zero, size: imageSize))
            context.scaleBy(x: scale, y: scale)
            page.draw(with: .mediaBox, to: context)
        }
        img.unlockFocus()
        
        if let tiff = img.tiffRepresentation,
           let bitmap = NSBitmapImageRep(data: tiff),
           let pngData = bitmap.representation(using: .png, properties: [:]) {
            let outURL = URL(fileURLWithPath: outputDir).appendingPathComponent("page-\(i+1).png")
            try? pngData.write(to: outURL)
            print("Rendered \(outputDir)/page-\(i+1).png (\(pngData.count) bytes)")
        }
    }
}

let projectDir = FileManager.default.currentDirectoryPath

// 1. Process Resume from public/
let publicResume = "\(projectDir)/public/Mohammed_Ismail_Resume.pdf"
renderPDF(pdfPath: publicResume, outputDir: "\(projectDir)/render_resume")
renderPDF(pdfPath: publicResume, outputDir: "\(projectDir)/docs")

// 2. Process Cover Letter if exists
let coverLetterPath = "\(projectDir)/docs/Mohammed_Ismail_Cover_Letter.pdf"
if FileManager.default.fileExists(atPath: coverLetterPath) {
    renderPDF(pdfPath: coverLetterPath, outputDir: "\(projectDir)/render_cover")
} else {
    print("Notice: Cover letter PDF not found at \(coverLetterPath). Skipping cover letter PNG rendering.")
}

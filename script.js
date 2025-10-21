// PDF to Image Converter with Security Protection
class PDFConverter {
    constructor() {
        this.images = [];
        this.originalPdf = null;
        this.initializeElements();
        this.setupEventListeners();
        this.setupPDFJS();
    }

    initializeElements() {
        this.dropZone = document.getElementById('dropZone');
        this.fileInput = document.getElementById('fileInput');
        this.imageFormat = document.getElementById('imageFormat');
        this.imageQuality = document.getElementById('imageQuality');
        this.qualityValue = document.getElementById('qualityValue');
        this.dpi = document.getElementById('dpi');
        this.processSection = document.getElementById('processSection');
        this.progressFill = document.getElementById('progressFill');
        this.progressText = document.getElementById('progressText');
        this.resultsSection = document.getElementById('resultsSection');
        this.downloadImages = document.getElementById('downloadImages');
        this.downloadPdf = document.getElementById('downloadPdf');
        this.previewContainer = document.getElementById('previewContainer');
    }

    setupEventListeners() {
        // Drag and drop events
        this.dropZone.addEventListener('click', () => this.fileInput.click());
        this.dropZone.addEventListener('dragover', (e) => this.handleDragOver(e));
        this.dropZone.addEventListener('dragleave', (e) => this.handleDragLeave(e));
        this.dropZone.addEventListener('drop', (e) => this.handleDrop(e));
        
        // File input change
        this.fileInput.addEventListener('change', (e) => this.handleFileSelect(e));
        
        // Quality slider
        this.imageQuality.addEventListener('input', (e) => {
            this.qualityValue.textContent = Math.round(e.target.value * 100) + '%';
        });
        
        // Download buttons
        this.downloadImages.addEventListener('click', () => this.downloadImagesAsZip());
        this.downloadPdf.addEventListener('click', () => this.downloadProtectedPDF());
        
        // Disable download buttons during processing
        this.downloadPdf.disabled = false;
        this.downloadImages.disabled = false;
    }

    setupPDFJS() {
        // Configure PDF.js worker
        if (typeof pdfjsLib !== 'undefined') {
            pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
        }
    }

    handleDragOver(e) {
        e.preventDefault();
        this.dropZone.classList.add('dragover');
    }

    handleDragLeave(e) {
        e.preventDefault();
        this.dropZone.classList.remove('dragover');
    }

    handleDrop(e) {
        e.preventDefault();
        this.dropZone.classList.remove('dragover');
        
        const files = e.dataTransfer.files;
        if (files.length > 0 && files[0].type === 'application/pdf') {
            this.processFile(files[0]);
        } else {
            this.showError('Silakan pilih file PDF yang valid.');
        }
    }

    handleFileSelect(e) {
        const file = e.target.files[0];
        if (file && file.type === 'application/pdf') {
            this.processFile(file);
        } else {
            this.showError('Silakan pilih file PDF yang valid.');
        }
    }

    async processFile(file) {
        try {
            this.showProcessSection();
            this.updateProgress(0, 'Membaca file PDF...');
            
            const arrayBuffer = await file.arrayBuffer();
            this.originalPdf = arrayBuffer;
            
            this.updateProgress(10, 'Menginisialisasi PDF.js...');
            
            const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
            const totalPages = pdf.numPages;
            
            // Show warning for large PDFs
            if (totalPages > 50) {
                this.showNotification(`⚠️ PDF besar terdeteksi (${totalPages} halaman). Proses mungkin memakan waktu lebih lama.`, 'info');
            }
            
            this.updateProgress(20, `Mengkonversi ${totalPages} halaman ke image...`);
            
            this.images = [];
            
            // For large PDFs, process in smaller batches to prevent memory issues
            const isLargePDF = totalPages > 50;
            const batchSize = isLargePDF ? 10 : 5; // Process 10 pages at a time for large PDFs
            
            for (let pageNum = 1; pageNum <= totalPages; pageNum++) {
                const page = await pdf.getPage(pageNum);
                const imageData = await this.renderPageToImage(page, pageNum);
                this.images.push(imageData);
                
                // Clear page from memory
                page.cleanup();
                
                const progress = 20 + ((pageNum / totalPages) * 60);
                this.updateProgress(progress, `Mengkonversi halaman ${pageNum} dari ${totalPages}...`);
                
                // Add delay for large PDFs to prevent browser freeze
                if (isLargePDF && pageNum % batchSize === 0) {
                    await this.delay(100); // 100ms delay every 10 pages
                }
            }
            
            this.updateProgress(90, 'Menyiapkan hasil...');
            this.showResults();
            this.updateProgress(100, 'Selesai!');
            
        } catch (error) {
            console.error('Error processing PDF:', error);
            this.showError('Terjadi kesalahan saat memproses PDF: ' + error.message);
        }
    }

    async renderPageToImage(page, pageNum) {
        // For large PDFs, use more aggressive scaling
        const baseScale = this.getDPIScale();
        const isLargePDF = this.images.length > 50; // More than 50 pages
        
        let scale = baseScale;
        let maxWidth = 2048;
        let maxHeight = 2048;
        
        // More aggressive scaling for large PDFs
        if (isLargePDF) {
            maxWidth = 1024;
            maxHeight = 1024;
            scale = Math.min(scale, 1.5); // Cap at 1.5x for large PDFs
        }
        
        const viewport = page.getViewport({ scale });
        
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');
        
        let finalWidth = viewport.width;
        let finalHeight = viewport.height;
        
        // Scale down if too large
        if (finalWidth > maxWidth || finalHeight > maxHeight) {
            const scaleDown = Math.min(maxWidth / finalWidth, maxHeight / finalHeight);
            finalWidth = Math.floor(finalWidth * scaleDown);
            finalHeight = Math.floor(finalHeight * scaleDown);
        }
        
        canvas.width = finalWidth;
        canvas.height = finalHeight;
        
        // Scale the viewport to match canvas size
        const scaledViewport = page.getViewport({ 
            scale: scale * (finalWidth / viewport.width) 
        });
        
        const renderContext = {
            canvasContext: context,
            viewport: scaledViewport
        };
        
        await page.render(renderContext).promise;
        
        const format = this.imageFormat.value;
        let quality = parseFloat(this.imageQuality.value);
        
        // Reduce quality for large PDFs to prevent string length errors
        if (isLargePDF) {
            quality = Math.min(quality, 0.6); // Max 60% quality for large PDFs
        }
        
        // Use JPEG for large PDFs to reduce string length
        const finalFormat = (isLargePDF && format === 'png') ? 'jpeg' : format;
        
        // For very large PDFs, use even more aggressive compression
        let finalQuality = quality;
        if (isLargePDF && pageNum > 20) {
            finalQuality = Math.min(quality, 0.4); // Max 40% quality for pages after 20
        }
        
        const dataURL = canvas.toDataURL(`image/${finalFormat}`, finalQuality);
        
        // Check if data URL is too large (over 1MB)
        if (dataURL.length > 1000000) { // 1MB limit
            // Reduce quality further
            const reducedQuality = Math.max(0.1, finalQuality * 0.5);
            return {
                dataURL: canvas.toDataURL(`image/${finalFormat}`, reducedQuality),
                format: finalFormat,
                pageNum: pageNum,
                width: finalWidth,
                height: finalHeight
            };
        }
        
        return {
            dataURL: dataURL,
            format: finalFormat,
            pageNum: pageNum,
            width: finalWidth,
            height: finalHeight
        };
    }

    getDPIScale() {
        const dpi = parseInt(this.dpi.value);
        const scale = dpi / 72; // 72 DPI is default
        return scale;
    }

    showProcessSection() {
        this.processSection.style.display = 'block';
        this.resultsSection.style.display = 'none';
    }

    updateProgress(percentage, text) {
        this.progressFill.style.width = percentage + '%';
        this.progressText.textContent = text;
    }

    showResults() {
        this.processSection.style.display = 'none';
        this.resultsSection.style.display = 'block';
        this.displayPreview();
    }

    displayPreview() {
        this.previewContainer.innerHTML = '';
        
        this.images.forEach((image, index) => {
            const previewItem = document.createElement('div');
            previewItem.className = 'preview-item';
            
            const img = document.createElement('img');
            img.src = image.dataURL;
            img.alt = `Halaman ${image.pageNum}`;
            img.title = `Halaman ${image.pageNum} - ${image.width}x${image.height}px`;
            
            previewItem.appendChild(img);
            this.previewContainer.appendChild(previewItem);
        });
    }

    downloadImagesAsZip() {
        // For simplicity, we'll download images individually
        // In a production app, you'd use a library like JSZip
        this.images.forEach((image, index) => {
            const link = document.createElement('a');
            link.download = `halaman_${image.pageNum}.${image.format}`;
            link.href = image.dataURL;
            link.click();
        });
    }

    async downloadProtectedPDF() {
        try {
            // Disable download button to prevent multiple clicks
            this.downloadPdf.disabled = true;
            this.downloadPdf.textContent = '⏳ Memproses...';
            
            this.showProcessSection();
            this.updateProgress(0, 'Membuat PDF yang dilindungi...');
            
            // Check if jsPDF is available
            if (typeof window.jspdf === 'undefined') {
                throw new Error('jsPDF library tidak tersedia. Pastikan koneksi internet stabil.');
            }
            
            const { jsPDF } = window.jspdf;
            const pdf = new jsPDF();
            
            // Process images with delay to prevent UI freeze
            const isLargePDF = this.images.length > 50;
            const batchSize = isLargePDF ? 5 : 10; // Smaller batches for large PDFs
            
            for (let i = 0; i < this.images.length; i++) {
                const image = this.images[i];
                
                if (i > 0) {
                    pdf.addPage();
                }
                
                // Calculate dimensions to fit page
                const pageWidth = pdf.internal.pageSize.getWidth();
                const pageHeight = pdf.internal.pageSize.getHeight();
                
                // Calculate scale to fit image in page
                const scaleX = pageWidth / image.width;
                const scaleY = pageHeight / image.height;
                const scale = Math.min(scaleX, scaleY);
                
                const scaledWidth = image.width * scale;
                const scaledHeight = image.height * scale;
                
                // Center the image
                const x = (pageWidth - scaledWidth) / 2;
                const y = (pageHeight - scaledHeight) / 2;
                
                // Add image to PDF
                pdf.addImage(image.dataURL, image.format.toUpperCase(), x, y, scaledWidth, scaledHeight);
                
                // Update progress
                const progress = ((i + 1) / this.images.length) * 80; // Reserve 20% for final steps
                this.updateProgress(progress, `Membuat halaman ${i + 1} dari ${this.images.length}...`);
                
                // Add delay to prevent UI freeze - more delay for large PDFs
                if (i < this.images.length - 1) {
                    const delayTime = isLargePDF ? 200 : 50; // 200ms for large PDFs, 50ms for small
                    await this.delay(delayTime);
                }
                
                // For large PDFs, add extra delay every batch
                if (isLargePDF && (i + 1) % batchSize === 0) {
                    await this.delay(300); // Extra 300ms delay every batch
                }
            }
            
            this.updateProgress(85, 'Menambahkan metadata keamanan...');
            
            // Add security features
            pdf.setProperties({
                title: 'Protected Document',
                subject: 'Document converted to images for security',
                author: 'PDF Security Converter',
                creator: 'PDF Security Converter',
                producer: 'PDF Security Converter'
            });
            
            this.updateProgress(95, 'Menyimpan PDF...');
            
            // Add delay before save to ensure all operations complete
            await this.delay(100);
            
            // Save the PDF
            pdf.save('protected_document.pdf');
            
            this.updateProgress(100, 'PDF terlindungi berhasil dibuat!');
            
            // Hide process section after success
            setTimeout(() => {
                this.processSection.style.display = 'none';
            }, 2000);
            
            // Re-enable download button
            this.downloadPdf.disabled = false;
            this.downloadPdf.textContent = 'Download Protected PDF';
            
        } catch (error) {
            console.error('Error creating protected PDF:', error);
            this.showError('Terjadi kesalahan saat membuat PDF terlindungi: ' + error.message);
            
            // Re-enable download button on error
            this.downloadPdf.disabled = false;
            this.downloadPdf.textContent = 'Download Protected PDF';
        }
    }

    // Helper method to add delays
    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    showError(message) {
        // Use better error notification instead of alert
        this.showNotification(message, 'error');
        this.processSection.style.display = 'none';
        this.resultsSection.style.display = 'none';
    }

    showNotification(message, type = 'info') {
        // Remove existing notifications
        const existingNotifications = document.querySelectorAll('.notification');
        existingNotifications.forEach(notif => notif.remove());
        
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'error' ? '#f44336' : '#4CAF50'};
            color: white;
            padding: 15px 20px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
            z-index: 1000;
            animation: slideIn 0.3s ease;
            max-width: 300px;
            word-wrap: break-word;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 5000);
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new PDFConverter();
});

// Add CSS for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

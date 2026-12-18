import { useEffect, useRef } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import '../styles/ResumeModal.css';

// Set up PDF.js worker with fallback
const pdfWorkerUrl = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;
pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

export default function ResumeModal({ employee, resume, onClose }) {
  const pdfViewerRef = useRef(null);
  const canvasRef = useRef(null);
  const resumeUrl = resume ? `${import.meta.env.BASE_URL}resumes/${encodeURIComponent(resume.file)}` : '';

  useEffect(() => {
    if (!resume || !pdfViewerRef.current) return;

    // Check if file is DOCX
    if (resume.file.endsWith('.docx')) {
      pdfViewerRef.current.innerHTML = `
        <div style="text-align: center; padding: 2rem; color: #1976d2;">
          <i class="fas fa-file-word" style="font-size: 3rem; margin-bottom: 1rem; display: block;"></i>
          <p style="font-size: 1.1rem; font-weight: 500; margin-bottom: 0.5rem;">Word Document</p>
          <p style="font-size: 0.9rem; color: #666; margin-bottom: 2rem;">
            This resume is in Microsoft Word format (.docx). Use the buttons below to open or download it.
          </p>
        </div>
      `;
      return;
    }

    const loadPdf = async () => {
      try {
        const pdf = await pdfjsLib.getDocument(resumeUrl).promise;
        const page = await pdf.getPage(1);
        
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');
        const viewport = page.getViewport({ scale: 1.5 });
        
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        canvas.style.maxWidth = '100%';
        canvas.style.height = 'auto';
        
        await page.render({ canvasContext: context, viewport }).promise;
        
        pdfViewerRef.current.innerHTML = '';
        const container = document.createElement('div');
        container.style.textAlign = 'center';
        container.style.padding = '1rem';
        container.appendChild(canvas);
        
        const pageInfo = document.createElement('p');
        pageInfo.style.textAlign = 'center';
        pageInfo.style.fontSize = '0.9rem';
        pageInfo.style.color = '#666';
        pageInfo.style.marginTop = '1rem';
        pageInfo.textContent = `Page 1 of ${pdf.numPages}`;
        container.appendChild(pageInfo);
        
        pdfViewerRef.current.appendChild(container);
      } catch (error) {
        console.error('Error loading PDF:', error);
        if (pdfViewerRef.current) {
          pdfViewerRef.current.innerHTML = `
            <div style="text-align: center; padding: 2rem; color: #1976d2;">
              <i class="fas fa-file-pdf" style="font-size: 3rem; margin-bottom: 1rem; display: block;"></i>
              <p style="font-size: 1.1rem; font-weight: 500; margin-bottom: 0.5rem;">PDF Document</p>
              <p style="font-size: 0.9rem; color: #666; margin-bottom: 2rem;">
                PDF viewer is not available in this environment. Use the buttons below to open or download the resume.
              </p>
            </div>
          `;
        }
      }
    };

    loadPdf();
  }, [resume, resumeUrl]);

  if (!resume) {
    return (
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal-content" onClick={e => e.stopPropagation()}>
          <div className="modal-header">
            <h2>{employee.name}'s Resume</h2>
            <button className="modal-close" onClick={onClose}>×</button>
          </div>
          <div className="modal-body">
            <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
              <div style={{ fontSize: '4rem', marginBottom: '1rem', color: '#ff9800' }}>
                <i className="fas fa-file-circle-question"></i>
              </div>
              <h3 style={{ color: '#003366', marginBottom: '0.5rem' }}>Resume Not Available</h3>
              <p style={{ color: '#666', marginBottom: '2rem' }}>
                Resume for <strong>{employee.name}</strong> has not been uploaded yet.
              </p>
              <div style={{
                background: '#fff3cd',
                border: '1px solid #ffc107',
                borderRadius: '4px',
                padding: '1rem',
                marginBottom: '2rem',
                textAlign: 'left'
              }}>
                <p style={{ margin: 0, fontSize: '0.95rem', color: '#856404' }}>
                  <i className="fas fa-info-circle" style={{ marginRight: '0.5rem' }}></i>
                  The resume will be available soon. Please check back later or contact HR for more information.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{employee.name}'s Resume</h2>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        
        <div className="modal-body">
          <div className="resume-info-header">
            <i className="fas fa-file-pdf"></i>
            <div>
              <p className="resume-info-title">PDF Resume Viewer</p>
              <p className="resume-info-file">{resume.file}</p>
            </div>
          </div>
          
          <div className="pdf-viewer" ref={pdfViewerRef}>
            <div className="loading">
              <i className="fas fa-spinner fa-spin"></i>
              <p>Loading PDF...</p>
            </div>
          </div>

          <div className="modal-actions">
            <a href={resumeUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              <i className="fas fa-external-link-alt"></i> Open in New Tab
            </a>
            <a href={resumeUrl} download className="btn btn-primary">
              <i className="fas fa-download"></i> Download
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

import { motion, AnimatePresence } from "framer-motion";
import { X, Download, Award, Calendar, Clock, BookOpen, Zap, Route, Shield, QrCode } from "lucide-react";
import { Dialog, DialogContent, DialogOverlay, DialogPortal } from "@/components/ui/dialog";
import munduLogo from "@/assets/mundu-logo-horizontal.svg";

interface CertificateData {
  title: string;
  issuer: string;
  date: string;
  hours: number;
  credential: string;
  type: "course" | "trilha";
  modules?: number;
  xpTotal?: number;
  userName?: string;
}

interface CertificateModalProps {
  isOpen: boolean;
  onClose: () => void;
  certificate: CertificateData | null;
}

export function CertificateModal({ isOpen, onClose, certificate }: CertificateModalProps) {
  if (!certificate) return null;

  const isTrilha = certificate.type === "trilha";

  const handleDownload = () => {
    // Placeholder for PDF download functionality
    console.log("Download PDF:", certificate.credential);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogPortal>
        <DialogOverlay className="bg-black/80 backdrop-blur-sm" />
        <DialogContent className="max-w-[95vw] md:max-w-[900px] p-0 border-0 bg-transparent overflow-hidden">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="relative"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute -top-12 right-0 z-50 h-10 w-10 rounded-full bg-background/80 backdrop-blur-sm border border-border/30 flex items-center justify-center text-foreground-muted hover:text-foreground transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            {/* A4 Horizontal Certificate - 297mm x 210mm ratio (1.414:1) */}
            <div 
              className="relative bg-gradient-to-br from-background via-card to-background border border-border/30 rounded-lg overflow-hidden shadow-2xl"
              style={{ aspectRatio: "297 / 210" }}
            >
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-5">
                <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>
              </div>

              {/* Decorative Corner Elements */}
              <div className="absolute top-0 left-0 w-32 h-32 md:w-48 md:h-48">
                <svg viewBox="0 0 100 100" className="w-full h-full text-primary/20">
                  <path d="M0 0 L100 0 L100 10 L10 10 L10 100 L0 100 Z" fill="currentColor" />
                </svg>
              </div>
              <div className="absolute bottom-0 right-0 w-32 h-32 md:w-48 md:h-48 rotate-180">
                <svg viewBox="0 0 100 100" className="w-full h-full text-primary/20">
                  <path d="M0 0 L100 0 L100 10 L10 10 L10 100 L0 100 Z" fill="currentColor" />
                </svg>
              </div>

              {/* Gradient Orbs */}
              <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-primary/5 blur-3xl" />
              <div className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full bg-secondary/5 blur-3xl" />

              {/* Certificate Content */}
              <div className="relative z-10 h-full flex flex-col p-6 md:p-10">
                {/* Header */}
                <div className="flex items-center justify-between mb-4 md:mb-6">
                  <img 
                    src={munduLogo} 
                    alt="MUNDU Academy" 
                    className="h-8 md:h-12 opacity-90"
                  />
                  <div className="flex items-center gap-2">
                    <Shield className="h-4 w-4 md:h-5 md:w-5 text-primary" />
                    <span className="text-xs md:text-sm text-foreground-muted font-medium">
                      Certificado Verificado
                    </span>
                  </div>
                </div>

                {/* Main Content */}
                <div className="flex-1 flex flex-col items-center justify-center text-center space-y-3 md:space-y-6">
                  {/* Certificate Type Badge */}
                  <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${
                    isTrilha 
                      ? "bg-gradient-to-r from-primary/20 to-accent/20 border border-primary/30" 
                      : "bg-gradient-to-r from-secondary/20 to-primary/20 border border-secondary/30"
                  }`}>
                    {isTrilha ? (
                      <Route className="h-4 w-4 md:h-5 md:w-5 text-primary" />
                    ) : (
                      <Award className="h-4 w-4 md:h-5 md:w-5 text-secondary" />
                    )}
                    <span className={`text-xs md:text-sm font-semibold ${isTrilha ? "text-primary" : "text-secondary"}`}>
                      {isTrilha ? "TRILHA DE APRENDIZADO" : "CERTIFICADO DE CONCLUSÃO"}
                    </span>
                  </div>

                  {/* Title */}
                  <h1 className="text-lg md:text-3xl lg:text-4xl font-bold text-foreground leading-tight">
                    CERTIFICAMOS QUE
                  </h1>

                  {/* User Name */}
                  <div className="py-2 md:py-4">
                    <p className="text-2xl md:text-4xl lg:text-5xl font-bold text-gradient-primary">
                      {certificate.userName || "João da Silva"}
                    </p>
                  </div>

                  {/* Completion Text */}
                  <p className="text-sm md:text-lg text-foreground-muted max-w-2xl">
                    concluiu com êxito {isTrilha ? "a trilha" : "o curso"} de
                  </p>

                  {/* Course/Trail Title */}
                  <h2 className="text-xl md:text-3xl lg:text-4xl font-bold text-foreground">
                    {certificate.title}
                  </h2>

                  {/* Details */}
                  <div className="flex flex-wrap items-center justify-center gap-3 md:gap-6 text-xs md:text-sm text-foreground-muted pt-2 md:pt-4">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 md:h-4 md:w-4" />
                      {certificate.date}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 md:h-4 md:w-4" />
                      {certificate.hours} horas
                    </span>
                    {isTrilha && certificate.modules && (
                      <span className="flex items-center gap-1.5">
                        <BookOpen className="h-3.5 w-3.5 md:h-4 md:w-4" />
                        {certificate.modules} módulos
                      </span>
                    )}
                    {isTrilha && certificate.xpTotal && (
                      <span className="flex items-center gap-1.5 text-primary font-medium">
                        <Zap className="h-3.5 w-3.5 md:h-4 md:w-4" />
                        {certificate.xpTotal.toLocaleString()} XP
                      </span>
                    )}
                  </div>
                </div>

                {/* Footer */}
                <div className="flex items-end justify-between pt-4 md:pt-6 border-t border-border/20">
                  {/* Issuer & Credential */}
                  <div className="space-y-1">
                    <p className="text-xs md:text-sm text-foreground-muted">
                      Emitido por <span className="text-foreground font-medium">{certificate.issuer}</span>
                    </p>
                    <p className="text-[10px] md:text-xs text-foreground-muted font-mono">
                      Credencial: {certificate.credential}
                    </p>
                  </div>

                  {/* QR Code Placeholder */}
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 md:h-16 md:w-16 rounded-lg bg-secondary/10 border border-secondary/20 flex items-center justify-center">
                      <QrCode className="h-6 w-6 md:h-8 md:w-8 text-secondary/60" />
                    </div>
                  </div>

                  {/* Signature Placeholder */}
                  <div className="text-right">
                    <div className="h-8 md:h-10 w-24 md:w-32 border-b border-foreground/30 mb-1" />
                    <p className="text-[10px] md:text-xs text-foreground-muted">Diretor Acadêmico</p>
                    <p className="text-[10px] md:text-xs text-foreground font-medium">MUNDU Academy</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Download Button */}
            <div className="flex justify-center mt-4">
              <motion.button
                onClick={handleDownload}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-semibold shadow-lg shadow-primary/30 hover:opacity-90 transition-opacity"
              >
                <Download className="h-5 w-5" />
                Baixar Certificado em PDF
              </motion.button>
            </div>
          </motion.div>
        </DialogContent>
      </DialogPortal>
    </Dialog>
  );
}

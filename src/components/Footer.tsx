import { Heart, Github, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ContactForm } from './ContactForm';

export function Footer() {
  return (
    <footer className="py-8 px-4 border-t bg-muted/30">
      <div className="container mx-auto grid md:grid-cols-2 gap-8">
        {/* Section Contact */}
        <div>
          <h3 className="font-bold text-lg mb-4">Contactez-moi</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Une question, une suggestion ou un bug à signaler ? N'hésitez pas à m'envoyer un message.
          </p>
          <ContactForm />
        </div>

        {/* Section Infos */}
        <div className="flex flex-col items-start md:items-end">
          <div className="flex flex-col items-start md:items-end mb-4">
            <p className="text-sm text-muted-foreground flex items-center gap-1">
              Créé Par Covanix <Heart className="h-4 w-4 text-destructive fill-destructive" />
            </p>
            <p className="text-xs text-muted-foreground/60 mt-4">
              © {new Date().getFullYear()} Mon QR . Tous droits réservés.
            </p>
          </div>
          <div className="flex items-center gap-6 mt-auto">
            <a
              href="https://github.com/Lejeune-2025"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1"
              aria-label="GitHub"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
            <Link
              to="/mentions-legales"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1"
            >
              <FileText className="h-4 w-4" />
              Mentions Légales
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

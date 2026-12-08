import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Send } from 'lucide-react';

export function ContactForm() {
  const [submitting, setSubmitting] = useState(false);
  const [succeeded, setSucceeded] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setError(null);

    const formData = new FormData(event.currentTarget);

    try {
      const response = await fetch("https://formspree.io/f/meelnbzw", {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        setSucceeded(true);
      } else {
        setError("Une erreur s'est produite lors de l'envoi du message.");
      }
    } catch (error) {
      setError("Une erreur réseau s'est produite. Veuillez vérifier votre connexion.");
    } finally {
      setSubmitting(false);
    }
  };

  if (succeeded) {
    return <p className="text-center text-green-600 font-medium">Merci pour votre message !</p>;
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label htmlFor="name">Nom</Label>
        <Input id="name" type="text" name="name" required />
      </div>
      <div>
        <Label htmlFor="email">Adresse Email</Label>
        <Input id="email" type="email" name="_replyto" required />
      </div>
      <div>
        <Label htmlFor="message">Message</Label>
        <Textarea id="message" name="message" required />
      </div>
      
      {error && <p className="text-sm text-destructive bg-destructive/10 p-3 rounded-md">{error}</p>}

      <Button type="submit" disabled={submitting} className="w-full gap-2">
        {submitting ? 'Envoi en cours...' : 'Envoyer le message'}
        {!submitting && <Send className="h-4 w-4" />}
      </Button>
    </form>
  );
}

import React, { useState } from 'react';
import { Mail, Send, CheckCircle } from 'lucide-react';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simular envio
    setTimeout(() => {
      setIsLoading(false);
      setIsSubscribed(true);
      setEmail('');
    }, 1500);
  };

  if (isSubscribed) {
    return (
      <section className="py-16 bg-gradient-to-r from-[var(--blog-primary)] to-[var(--blog-secondary)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-white rounded-2xl p-8 shadow-xl">
            <CheckCircle size={64} className="text-green-500 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              Inscrição Realizada com Sucesso!
            </h3>
            <p className="text-gray-600 mb-6">
              Obrigado por se juntar à nossa comunidade. Você receberá nossas reflexões semanais em seu e-mail.
            </p>
            <button 
              onClick={() => setIsSubscribed(false)}
              className="text-[var(--blog-primary)] hover:text-[var(--blog-secondary)] font-semibold"
            >
              Inscrever outro e-mail
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-gradient-to-r from-[var(--blog-primary)] to-[var(--blog-secondary)]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="text-white mb-8">
          <Mail size={48} className="mx-auto mb-4 opacity-90" />
          <h2 className="text-4xl font-bold mb-4 font-display">
            Receba Reflexões Semanais
          </h2>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            Inscreva-se em nossa newsletter e receba conteúdo inspirador, 
            reflexões bíblicas e orientações espirituais diretamente em seu e-mail.
          </p>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-xl max-w-md mx-auto">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Seu melhor e-mail
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seu@email.com"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--blog-primary)] focus:border-transparent outline-none transition-all duration-200"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[var(--blog-primary)] hover:bg-[var(--blog-secondary)] text-white py-3 px-6 rounded-lg font-semibold flex items-center justify-center space-x-2 transition-all duration-300 disabled:opacity-70"
            >
              {isLoading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  <span>Inscrevendo...</span>
                </>
              ) : (
                <>
                  <Send size={20} />
                  <span>Inscrever-se Gratuitamente</span>
                </>
              )}
            </button>
          </form>

          <div className="mt-6 text-sm text-gray-500 space-y-2">
            <p>✓ Conteúdo exclusivo toda semana</p>
            <p>✓ Sem spam, apenas inspiração</p>
            <p>✓ Cancele a qualquer momento</p>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="mt-8 text-white opacity-80">
          <p className="text-sm">
            Junte-se a mais de <strong>1.200 irmãos</strong> que já recebem nossas reflexões
          </p>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;


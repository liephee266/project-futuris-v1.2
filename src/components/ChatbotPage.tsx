import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { db } from '../database/sqlite-simulator';
import { MessageCircle, Send, Bot, User, Lightbulb } from 'lucide-react';

interface ChatbotPageProps {
  onPageChange: (page: string) => void;
}

interface Message {
  id: string;
  type: 'user' | 'bot';
  content: string;
  timestamp: Date;
}

export function ChatbotPage({ onPageChange }: ChatbotPageProps) {
  const { currentUser } = useAuth();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'bot',
      content: 'Bonjour ! Je suis votre assistant d\'orientation Futuris. Comment puis-je vous aider aujourd\'hui ?',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const quickActions = [
    'Recommander des lycées',
    'Expliquer les séries du BAC',
    'Carrières en informatique',
    'Universités de Brazzaville',
    'Comment choisir ma filière ?'
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateBotResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase();

    // Réponses contextuelles basées sur la base de données
    if (message.includes('lycée') || message.includes('lycees') || message.includes('bepc')) {
      const lycees = db.getEtablissements({ niveau: 'Lycee' });
      const lyceeNames = lycees.slice(0, 3).map(l => l.nom).join(', ');
      return `Je recommande ces excellents lycées du Congo-Brazzaville : ${lyceeNames}. Pour voir la liste complète avec filtres, visitez notre section Orientation BEPC.`;
    }

    if (message.includes('université') || message.includes('universites') || message.includes('bac')) {
      const universites = db.getEtablissements({ niveau: 'Universite' });
      const univNames = universites.map(u => u.nom).join(', ');
      return `Les principales universités disponibles sont : ${univNames}. Chacune offre des filières spécialisées selon vos intérêts.`;
    }

    if (message.includes('série') || message.includes('series') || message.includes('a1') || message.includes('c') || message.includes('d')) {
      const series = db.getSeries('BAC');
      let response = 'Les séries du BAC au Congo-Brazzaville sont :\n\n';
      series.forEach(serie => {
        response += `• ${serie.code} - ${serie.nom}: ${serie.matieres_principales}\n`;
      });
      return response;
    }

    if (message.includes('informatique') || message.includes('programmation') || message.includes('technologie')) {
      return 'Les carrières en informatique offrent d\'excellentes opportunités ! Vous pouvez devenir développeur, administrateur système, ou analyste. La filière Informatique à l\'Université Marien Ngouabi est excellente pour commencer.';
    }

    if (message.includes('brazzaville')) {
      const etablissementsBzv = db.getEtablissements({ ville: 'Brazzaville' });
      return `Brazzaville compte ${etablissementsBzv.length} établissements dans notre base : lycées publics et privés, plus la prestigieuse Université Marien Ngouabi avec de nombreuses filières.`;
    }

    if (message.includes('choisir') || message.includes('orientation') || message.includes('aide')) {
      return 'Pour bien choisir votre orientation, je recommande notre analyse personnalisée ! Elle évalue vos compétences, intérêts et objectifs pour vous proposer les meilleures options. Voulez-vous commencer l\'analyse ?';
    }

    if (message.includes('médecine') || message.includes('santé') || message.includes('docteur')) {
      return 'Les études de médecine sont disponibles à l\'Université Marien Ngouabi. Il faut exceller en Sciences (série D recommandée) et avoir une moyenne élevée. La formation dure plusieurs années mais débouche sur une carrière gratifiante.';
    }

    if (message.includes('droit') || message.includes('avocat') || message.includes('justice')) {
      return 'Le droit est une excellente voie ! Avec de bonnes performances en série A1 ou A2, vous pouvez intégrer la filière Droit à l\'Université Marien Ngouabi. Les débouchés incluent avocat, magistrat, ou fonction publique.';
    }

    if (message.includes('économie') || message.includes('gestion') || message.includes('entreprise')) {
      return 'Les filières Économie et Gestion offrent de nombreuses opportunités. L\'Institut Supérieur de Management propose d\'excellentes formations en gestion d\'entreprise. Ces domaines sont en forte demande au Congo.';
    }

    // Réponse par défaut
    return 'Je peux vous aider avec l\'orientation scolaire au Congo-Brazzaville. Posez-moi des questions sur les lycées, universités, filières ou utilisez les suggestions rapides ci-dessous !';
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputMessage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Ajouter à l'historique si utilisateur connecté
    if (currentUser) {
      db.addHistorique(currentUser.id, 'Question chatbot', inputMessage);
    }

    // Simuler délai de réponse
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        content: generateBotResponse(inputMessage),
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  const handleQuickAction = (action: string) => {
    setInputMessage(action);
    handleSendMessage();
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#2c3e50] to-[#3498db] text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <MessageCircle className="h-16 w-16 mx-auto mb-4 text-[#f39c12]" />
          <h1 className="text-4xl font-bold mb-4">Assistant d'Orientation</h1>
          <p className="text-xl max-w-2xl mx-auto">
            Posez vos questions sur l'orientation scolaire au Congo-Brazzaville
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Chat Container */}
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            {/* Messages */}
            <div className="h-96 overflow-y-auto p-6 space-y-4" style={{ maxHeight: '60vh' }}>
              {messages.map(message => (
                <div
                  key={message.id}
                  className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex items-start space-x-3 max-w-xs lg:max-w-md ${
                    message.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                  }`}>
                    <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                      message.type === 'user' ? 'bg-[#3498db]' : 'bg-[#e74c3c]'
                    }`}>
                      {message.type === 'user' ? 
                        <User className="w-4 h-4 text-white" /> : 
                        <Bot className="w-4 h-4 text-white" />
                      }
                    </div>
                    <div className={`px-4 py-2 rounded-2xl ${
                      message.type === 'user'
                        ? 'bg-[#3498db] text-white rounded-br-sm'
                        : 'bg-gray-100 text-gray-800 rounded-bl-sm'
                    }`}>
                      <p className="whitespace-pre-wrap">{message.content}</p>
                      <span className="text-xs opacity-70 mt-1 block">
                        {message.timestamp.toLocaleTimeString('fr-FR', { 
                          hour: '2-digit', 
                          minute: '2-digit' 
                        })}
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0 w-8 h-8 bg-[#e74c3c] rounded-full flex items-center justify-center">
                      <Bot className="w-4 h-4 text-white" />
                    </div>
                    <div className="bg-gray-100 px-4 py-2 rounded-2xl rounded-bl-sm">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Actions */}
            <div className="px-6 py-4 bg-gray-50 border-t">
              <div className="flex items-center gap-2 mb-3">
                <Lightbulb className="h-4 w-4 text-[#f39c12]" />
                <span className="text-sm font-medium text-gray-700">Suggestions rapides :</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {quickActions.map((action, index) => (
                  <button
                    key={index}
                    onClick={() => handleQuickAction(action)}
                    className="px-3 py-1 bg-white border border-gray-200 rounded-full text-sm hover:bg-[#3498db] hover:text-white transition-colors"
                  >
                    {action}
                  </button>
                ))}
              </div>
            </div>

            {/* Input */}
            <div className="p-6 border-t bg-white">
              <div className="flex space-x-4">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Posez votre question sur l'orientation..."
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3498db] focus:border-transparent"
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!inputMessage.trim() || isTyping}
                  className="px-6 py-3 bg-[#3498db] hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg transition-colors flex items-center space-x-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Envoyer</span>
                </button>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-8 bg-gradient-to-r from-[#3498db] to-[#2c3e50] rounded-lg p-6 text-white text-center">
            <h3 className="text-xl font-bold mb-2">
              Besoin d'une analyse plus poussée ?
            </h3>
            <p className="mb-4">
              Utilisez notre système d'analyse personnalisée pour des recommandations détaillées
            </p>
            <button
              onClick={() => currentUser ? onPageChange('analyze') : onPageChange('auth')}
              className="px-6 py-3 bg-[#e74c3c] hover:bg-red-600 text-white font-semibold rounded-lg transition-colors"
            >
              {currentUser ? 'Commencer l\'analyse' : 'Se connecter pour analyser'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}